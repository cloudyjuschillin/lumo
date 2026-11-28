import os
import time
import uuid
import firebase_admin
from firebase_admin import credentials, firestore
from flask import Flask, render_template, request, jsonify, session, Response, stream_with_context, redirect, url_for, abort
from dotenv import load_dotenv
from werkzeug.exceptions import HTTPException
from google import genai
from google.genai import types

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY") or os.urandom(24)
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024

ALLOWED_IMAGE_TYPES = {"image/png", "image/jpeg", "image/webp"}
MODEL_NAME = os.getenv("MODEL_NAME", "gemini-3.5-flash-lite")
SYSTEM_PROMPT = "You are a helpful Lumo learning assistant. Keep answers clear and concise."
ERROR_MARKER = "[[ERROR]]"
MAX_HISTORY_MESSAGES = 12

client = genai.Client(http_options={"api_version": "v1beta"})

db = None
cred_path = os.getenv("FIREBASE_CREDENTIALS")
if cred_path and os.path.exists(cred_path):
    firebase_admin.initialize_app(credentials.Certificate(cred_path))
    db = firestore.client()

HISTORY = {}
RETRY_DELAYS = (0.5, 1, 2)
THINKING_LEVELS = [os.getenv("THINKING_LEVEL", "minimal"), "low"]


def get_sid():
    if "sid" not in session:
        session["sid"] = uuid.uuid4().hex
    return session["sid"]


def is_busy_error(e):
    code = getattr(e, "code", None)
    text = str(e).lower()
    return code == 503 or "unavailable" in text or "high demand" in text


def make_config():
    kwargs = {"system_instruction": SYSTEM_PROMPT}
    if THINKING_LEVELS:
        try:
            kwargs["thinking_config"] = types.ThinkingConfig(thinking_level=THINKING_LEVELS[0])
        except Exception:
            THINKING_LEVELS.clear()
    return types.GenerateContentConfig(**kwargs)


def open_stream(contents):
    delays = list(RETRY_DELAYS) + [None]
    attempt = 0
    while True:
        try:
            stream = client.models.generate_content_stream(
                model=MODEL_NAME,
                contents=contents,
                config=make_config(),
            )
            return stream, next(stream, None)
        except Exception as e:
            if THINKING_LEVELS and "thinking" in str(e).lower():
                THINKING_LEVELS.pop(0)
                continue
            delay = delays[attempt]
            attempt += 1
            if delay is None or not is_busy_error(e):
                raise
            time.sleep(delay)


def friendly_error(e):
    code = getattr(e, "code", None)
    text = str(e).lower()
    if code == 503 or "unavailable" in text:
        return "The AI is very busy right now. Please wait a moment and try again.", 503
    if code == 429 or "quota" in text or "resource_exhausted" in text:
        return "Too many requests right now. Please wait a minute and try again.", 429
    if code in (401, 403) or "api key" in text or "permission" in text:
        return "The assistant isn't set up correctly. Please contact the site owner.", 500
    if code == 404:
        return "The AI model is currently unavailable. Please contact the site owner.", 500
    if code == 400:
        return "The assistant couldn't process that message. Try rephrasing it or using a different image.", 400
    if "timeout" in text or "timed out" in text or "connect" in text:
        return "Couldn't reach the AI service. Check your connection and try again.", 504
    return "Something went wrong while getting a reply. Please try again.", 500


def log_chat(sid, user_text, reply_text):
    if db is None:
        return
    try:
        db.collection("chats").document(sid).collection("messages").add({
            "user": user_text,
            "reply": reply_text,
            "created": firestore.SERVER_TIMESTAMP,
        })
    except Exception as e:
        print(f"Firebase error: {e}")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/learn")
def learn():
    return render_template("learn.html")


@app.route("/signup")
def signup():
    return render_template("signup.html")


@app.route("/human-development")
def human_development():
    return render_template("human-development.html")


LEGACY_PAGES = {
    "index": "home",
    "index2": "learn",
    "signup": "signup",
    "human-development": "human_development",
}


@app.route("/<page>.html")
def legacy_page(page):
    endpoint = LEGACY_PAGES.get(page)
    if endpoint is None:
        abort(404)
    return redirect(url_for(endpoint, **request.args), 301)


ERROR_MESSAGES = {
    400: "That request couldn't be understood.",
    404: "We couldn't find that page.",
    405: "That action isn't allowed here.",
    413: "Image is too large. Maximum size is 5 MB.",
    500: "Something went wrong on our side. Please try again.",
}


def error_response(code, message):
    if request.path.startswith("/chat"):
        return jsonify({"error": message}), code
    try:
        return render_template("error.html", code=code, message=message), code
    except Exception:
        return message, code


@app.errorhandler(HTTPException)
def handle_http_exception(e):
    code = e.code or 500
    return error_response(code, ERROR_MESSAGES.get(code, "Something went wrong. Please try again."))


@app.errorhandler(Exception)
def handle_exception(e):
    app.logger.exception("Unhandled error: %s", e)
    return error_response(500, ERROR_MESSAGES[500])


@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.form.get("message", "").strip()
    image = request.files.get("image")
    image_bytes = None
    image_type = None

    if image and image.filename:
        image_type = image.mimetype
        if image_type not in ALLOWED_IMAGE_TYPES:
            return jsonify({"error": "Unsupported image type. Use PNG, JPEG or WebP."}), 400
        image_bytes = image.read()
        if not image_bytes:
            return jsonify({"error": "Empty image file"}), 400

    if not user_message and not image_bytes:
        return jsonify({"error": "Empty message"}), 400

    sid = get_sid()
    history = list(HISTORY.get(sid, []))

    stored_text = user_message
    if image_bytes:
        stored_text = (user_message + " " if user_message else "") + "[image attached]"

    parts = []
    if image_bytes:
        parts.append(types.Part.from_bytes(data=image_bytes, mime_type=image_type))
    parts.append(types.Part.from_text(text=user_message or "Describe this image."))

    contents = history + [types.Content(role="user", parts=parts)]

    try:
        stream, first_chunk = open_stream(contents)
    except Exception as e:
        print(f"Gemini error: {e}")
        message, status = friendly_error(e)
        return jsonify({"error": message}), status

    def generate():
        reply_parts = []
        try:
            chunk = first_chunk
            while chunk is not None:
                text = chunk.text or ""
                if text:
                    reply_parts.append(text)
                    yield text
                chunk = next(stream, None)
        except Exception as e:
            print(f"Gemini stream error: {e}")
            yield ERROR_MARKER + friendly_error(e)[0]
            return

        reply_text = "".join(reply_parts)
        if not reply_text.strip():
            yield ERROR_MARKER + "The assistant didn't return an answer. Please try again."
            return

        history.append({"role": "user", "parts": [{"text": stored_text}]})
        history.append({"role": "model", "parts": [{"text": reply_text}]})
        HISTORY[sid] = history[-MAX_HISTORY_MESSAGES:]
        log_chat(sid, stored_text, reply_text)

    return Response(
        stream_with_context(generate()),
        mimetype="text/plain",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


if __name__ == "__main__":
    app.run(debug=True)

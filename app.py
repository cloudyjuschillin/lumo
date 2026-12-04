import json
import os
import re
import time
import uuid
import base64
import sqlite3
import tempfile
from contextlib import closing
from datetime import datetime, timezone
from flask import Flask, render_template, request, jsonify, session, Response, stream_with_context, redirect, url_for, abort
from dotenv import load_dotenv
from werkzeug.exceptions import HTTPException
from werkzeug.security import generate_password_hash, check_password_hash
from openai import OpenAI, APIError, APIConnectionError, RateLimitError, AuthenticationError, APIStatusError

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY") or os.urandom(24)
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024

ALLOWED_IMAGE_TYPES = {"image/png", "image/jpeg", "image/webp"}
# MODEL_NAME = os.getenv("MODEL_NAME", "gpt-4o-mini")
MODEL_NAME = os.getenv("MODEL_NAME", "").strip()
SYSTEM_PROMPT = "You are a helpful Lumo learning assistant. Keep answers clear and concise."
ERROR_MARKER = "[[ERROR]]"
MAX_HISTORY_MESSAGES = 12
IS_VERCEL = bool(os.getenv("VERCEL"))

HISTORY = {}
RETRY_DELAYS = (0.5, 1) if IS_VERCEL else (0.5, 1, 2)


def _clean_env(name):
    return os.getenv(name, "").strip().strip('"').strip("'")


def get_ai_clients():
    """Return configured (provider, OpenAI client, model_name) entries in priority order."""
    providers = [
        ("groq", "GROQ_API_KEY", "https://api.groq.com/openai/v1", "openai/gpt-oss-120b"),
        ("openai", "OPENAI_API_KEY", None, "gpt-4o-mini"),
        ("gemini", "GEMINI_API_KEY", "https://generativelanguage.googleapis.com/v1beta/openai/", "gemini-2.5-flash"),
    ]
    clients = []
    for name, env_var, base_url, default_model in providers:
        key = _clean_env(env_var)
        if not key:
            continue
        kwargs = {"api_key": key, "timeout": 25.0}
        if base_url:
            kwargs["base_url"] = base_url
        clients.append((name, OpenAI(**kwargs), MODEL_NAME or default_model))
    return clients


def get_sid():
    if "sid" not in session:
        session["sid"] = uuid.uuid4().hex
    return session["sid"]


def is_busy_error(e):
    status = getattr(e, "status_code", None)
    text = str(e).lower()
    return status in (429, 503) or "overloaded" in text or "server_error" in text


def call_with_retry(fn):
    delays = list(RETRY_DELAYS) + [None]
    attempt = 0
    while True:
        try:
            return fn()
        except Exception as e:
            delay = delays[attempt]
            attempt += 1
            if delay is None or not is_busy_error(e):
                raise
            time.sleep(delay)


def open_stream(client, model_name, messages):
    def _create():
        stream = client.chat.completions.create(
            model=model_name,
            messages=messages,
            stream=True,
        )
        return stream, next(stream, None)

    return call_with_retry(_create)


def complete_chat(client, model_name, messages):
    def _create():
        return client.chat.completions.create(
            model=model_name,
            messages=messages,
            stream=False,
        )

    return call_with_retry(_create)


def friendly_error(e):
    status = getattr(e, "status_code", None)
    text = str(e).lower()

    if isinstance(e, AuthenticationError) or status in (401, 403):
        return "The assistant isn't set up correctly. Please contact the site owner.", 500
    if isinstance(e, RateLimitError) or status == 429:
        if "quota" in text or "billing" in text:
            return "The AI service quota has been exceeded. Please contact the site owner.", 429
        return "Too many requests right now. Please wait a minute and try again.", 429
    if status == 503 or "overloaded" in text:
        return "The AI is very busy right now. Please wait a moment and try again.", 503
    if status == 404:
        return "The AI model is currently unavailable. Please contact the site owner.", 500
    if status == 400:
        return "The assistant couldn't process that message. Try rephrasing it or using a different image.", 400
    if isinstance(e, APIConnectionError) or "timeout" in text or "timed out" in text:
        return "Couldn't reach the AI service. Check your connection and try again.", 504
    return "Something went wrong while getting a reply. Please try again.", 500


@app.route("/")
def home():
    return render_template(
        "human-development.html",
        tutor_contact_email=os.getenv("LUMO_TUTOR_CONTACT_EMAIL", "").strip(),
    )

@app.route("/human-development")
def human_development():
    return render_template(
        "human-development.html",
        tutor_contact_email=os.getenv("LUMO_TUTOR_CONTACT_EMAIL", "").strip(),
    )

@app.route("/teacher-dashboard")
def teacher_dashboard():
    return render_template("teacher-dashboard.html")

@app.route("/tutors")
def tutors():
    return render_template(
        "tutors.html",
        tutor_contact_email=os.getenv("LUMO_TUTOR_CONTACT_EMAIL", "").strip(),
    )

DB_PATH = os.getenv("SIGNUP_DB_PATH") or os.path.join(app.root_path, "lumo.db")
VALID_ROLES = {"Learner", "Teacher", "Mentor"}
VALID_INTERESTS = {"digital", "learning", "educators", "wellbeing"}
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def init_db():
    """Create or migrate the local SQLite signups table."""
    global DB_PATH
    schema = """
        CREATE TABLE IF NOT EXISTS signups (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL DEFAULT '',
            role TEXT NOT NULL,
            interest TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """

    def _apply(path):
        with closing(sqlite3.connect(path)) as conn:
            conn.execute(schema)
            cols = {row[1] for row in conn.execute("PRAGMA table_info(signups)").fetchall()}
            if "password_hash" not in cols:
                conn.execute("ALTER TABLE signups ADD COLUMN password_hash TEXT NOT NULL DEFAULT ''")
            conn.commit()

    try:
        _apply(DB_PATH)
    except sqlite3.OperationalError:
        DB_PATH = os.path.join(tempfile.gettempdir(), "lumo.db")
        _apply(DB_PATH)


init_db()


@app.context_processor
def inject_current_user():
    return {"current_user": session.get("profile")}


@app.route("/signup", methods=["GET", "POST"])
def signup():
    if request.method == "GET":
        if session.get("profile"):
            return redirect(url_for("account"))
        return render_template("signup.html")

    payload = request.get_json(silent=True) if request.is_json else request.form
    payload = payload or {}

    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip().lower()
    password = str(payload.get("password", ""))
    role = str(payload.get("role", "Learner")).strip()
    interest = str(payload.get("interest", "")).strip()

    def validation_error(message, status=400):
        if request.is_json:
            return jsonify({"error": message}), status
        return render_template("signup.html", error=message), status

    if not name or len(name) > 100:
        return validation_error("Please enter your name (up to 100 characters).")
    if not email or len(email) > 254 or not EMAIL_RE.match(email):
        return validation_error("Please enter a valid email address.")
    if len(password) < 6:
        return validation_error("Password must be at least 6 characters.")
    if role not in VALID_ROLES:
        return validation_error("Please choose a valid role.")
    if interest not in VALID_INTERESTS:
        return validation_error("Please choose a valid learning interest.")

    profile_id = uuid.uuid4().hex
    created_at = datetime.now(timezone.utc).isoformat()
    password_hash = generate_password_hash(password)
    try:
        with closing(sqlite3.connect(DB_PATH)) as conn:
            conn.execute(
                "INSERT INTO signups (id, name, email, password_hash, role, interest, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (profile_id, name, email, password_hash, role, interest, created_at),
            )
            conn.commit()
    except sqlite3.IntegrityError:
        return validation_error("An account with this email already exists.", 409)

    profile = {
        "id": profile_id,
        "name": name,
        "email": email,
        "role": role,
        "interest": interest,
    }
    session["profile"] = profile

    next_url = f"{url_for('home')}?category={interest}#find-support"
    if request.is_json:
        return jsonify({"ok": True, "profile": profile, "next_url": next_url, "account_url": url_for("account")}), 201
    return redirect(url_for("account"))


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        if session.get("profile"):
            return redirect(url_for("account"))
        return render_template("login.html")

    payload = request.get_json(silent=True) if request.is_json else request.form
    payload = payload or {}

    email = str(payload.get("email", "")).strip().lower()
    password = str(payload.get("password", ""))

    def auth_error(message, status=401):
        if request.is_json:
            return jsonify({"error": message}), status
        return render_template("login.html", error=message), status

    if not email or not password:
        return auth_error("Please enter your email and password.", 400)

    with closing(sqlite3.connect(DB_PATH)) as conn:
        conn.row_factory = sqlite3.Row
        row = conn.execute(
            "SELECT id, name, email, password_hash, role, interest FROM signups WHERE email = ?",
            (email,),
        ).fetchone()

    if not row or not row["password_hash"] or not check_password_hash(row["password_hash"], password):
        return auth_error("Invalid email or password.")

    profile = {
        "id": row["id"],
        "name": row["name"],
        "email": row["email"],
        "role": row["role"],
        "interest": row["interest"],
    }
    session["profile"] = profile

    if request.is_json:
        return jsonify({"ok": True, "profile": profile, "next_url": url_for("account")}), 200
    return redirect(url_for("account"))


@app.route("/logout", methods=["GET", "POST"])
def logout():
    session.pop("profile", None)
    if request.is_json:
        return jsonify({"ok": True, "next_url": url_for("home")}), 200
    return redirect(url_for("home"))


@app.route("/account", methods=["GET", "POST"])
def account():
    profile = session.get("profile")
    if not profile:
        if request.is_json:
            return jsonify({"error": "Authentication required."}), 401
        return redirect(url_for("login"))

    if request.method == "GET":
        return render_template("account.html", profile=profile)

    payload = request.get_json(silent=True) if request.is_json else request.form
    payload = payload or {}

    name = str(payload.get("name", "")).strip()
    role = str(payload.get("role", profile["role"])).strip()
    interest = str(payload.get("interest", profile["interest"])).strip()

    def update_error(message, status=400):
        if request.is_json:
            return jsonify({"error": message}), status
        return render_template("account.html", profile=profile, error=message), status

    if not name or len(name) > 100:
        return update_error("Please enter your name (up to 100 characters).")
    if role not in VALID_ROLES:
        return update_error("Please choose a valid role.")
    if interest not in VALID_INTERESTS:
        return update_error("Please choose a valid learning interest.")

    with closing(sqlite3.connect(DB_PATH)) as conn:
        conn.execute(
            "UPDATE signups SET name = ?, role = ?, interest = ? WHERE id = ?",
            (name, role, interest, profile["id"]),
        )
        conn.commit()

    updated_profile = {
        "id": profile["id"],
        "name": name,
        "email": profile["email"],
        "role": role,
        "interest": interest,
    }
    session["profile"] = updated_profile

    if request.is_json:
        return jsonify({"ok": True, "profile": updated_profile}), 200
    return render_template("account.html", profile=updated_profile, saved=True)


@app.route("/api/profile", methods=["GET"])
def api_profile():
    return jsonify({"profile": session.get("profile")})


@app.route("/index")
def index():
    return render_template("index.html")


LEGACY_PAGES = {
    "index": "home",
    "index2": "home",
    "signup": "signup",
    "human-development": "home",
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


def parse_client_history(raw_history, fallback):
    if not raw_history:
        return list(fallback)
    try:
        parsed = json.loads(raw_history)
    except (ValueError, TypeError):
        return list(fallback)
    if not isinstance(parsed, list):
        return list(fallback)
    cleaned = []
    for item in parsed:
        if not isinstance(item, dict):
            continue
        role = item.get("role")
        content = item.get("content")
        if role in ("user", "assistant") and isinstance(content, str) and content.strip():
            cleaned.append({"role": role, "content": content})
    return cleaned[-MAX_HISTORY_MESSAGES:]


@app.route("/chat", methods=["POST"])
def chat():
    clients = get_ai_clients()
    if not clients:
        app.logger.error("Chat error: none of GROQ_API_KEY, OPENAI_API_KEY, or GEMINI_API_KEY are set.")
        return jsonify({"error": "The assistant isn't set up correctly. Please contact the site owner."}), 500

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
    history = parse_client_history(request.form.get("history"), HISTORY.get(sid, []))

    stored_text = user_message
    if image_bytes:
        stored_text = (user_message + " " if user_message else "") + "[image attached]"

    # Build OpenAI user message content
    if image_bytes:
        b64_image = base64.b64encode(image_bytes).decode("utf-8")
        user_content = [
            {"type": "text", "text": user_message or "Describe this image."},
            {
                "type": "image_url",
                "image_url": {"url": f"data:{image_type};base64,{b64_image}"},
            },
        ]
    else:
        user_content = user_message

    messages = (
        [{"role": "system", "content": SYSTEM_PROMPT}]
        + history
        + [{"role": "user", "content": user_content}]
    )

    def _should_fallback(e):
        status = getattr(e, "status_code", None)
        return isinstance(e, AuthenticationError) or status in (401, 403, 404, 429)

    if IS_VERCEL:
        completion = None
        last_error = None
        for provider, client, model_name in clients:
            try:
                completion = complete_chat(client, model_name, messages)
                break
            except Exception as e:
                last_error = e
                app.logger.error("AI provider %s failed: %s", provider, e)
                if not _should_fallback(e):
                    break

        if completion is None:
            message, status = friendly_error(last_error)
            return jsonify({"error": message}), status

        reply_text = ""
        if completion.choices and completion.choices[0].message:
            reply_text = completion.choices[0].message.content or ""
        if not reply_text.strip():
            return jsonify({"error": "The assistant didn't return an answer. Please try again."}), 502

        history.append({"role": "user", "content": stored_text})
        history.append({"role": "assistant", "content": reply_text})
        HISTORY[sid] = history[-MAX_HISTORY_MESSAGES:]
        return Response(reply_text, mimetype="text/plain", headers={"Cache-Control": "no-cache"})

    stream = first_chunk = last_error = None
    for provider, client, model_name in clients:
        try:
            stream, first_chunk = open_stream(client, model_name, messages)
            break
        except Exception as e:
            last_error = e
            app.logger.error("AI provider %s stream failed: %s", provider, e)
            if not _should_fallback(e):
                break

    if stream is None:
        message, status = friendly_error(last_error)
        return jsonify({"error": message}), status

    def generate():
        reply_parts = []
        try:
            chunk = first_chunk
            while chunk is not None:
                if chunk.choices and chunk.choices[0].delta.content:
                    text = chunk.choices[0].delta.content
                    reply_parts.append(text)
                    yield text
                chunk = next(stream, None)
        except Exception as e:
            print(f"OpenAI stream error: {e}")
            yield ERROR_MARKER + friendly_error(e)[0]
            return

        reply_text = "".join(reply_parts)
        if not reply_text.strip():
            yield ERROR_MARKER + "The assistant didn't return an answer. Please try again."
            return

        history.append({"role": "user", "content": stored_text})
        history.append({"role": "assistant", "content": reply_text})
        HISTORY[sid] = history[-MAX_HISTORY_MESSAGES:]

    return Response(
        stream_with_context(generate()),
        mimetype="text/plain",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


if __name__ == "__main__":
    app.run(debug=True)

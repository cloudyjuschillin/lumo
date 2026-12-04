(function () {
  const input = document.getElementById("user-input");
  const sendBtn = document.getElementById("send-btn");
  const chatBox = document.getElementById("chat-box");
  const chatPanel = document.getElementById("chat-panel");
  const chatToggle = document.getElementById("chat-toggle");
  const chatClose = document.getElementById("chat-close");
  const imageInput = document.getElementById("image-input");
  const attachBtn = document.getElementById("attach-btn");
  const previewBox = document.getElementById("image-preview");
  const previewImg = document.getElementById("preview-img");
  const previewRemove = document.getElementById("preview-remove");

  if (!input || !sendBtn || !chatBox || !chatPanel || !chatToggle || !chatClose) {
    return;
  }

  const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
  const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
  let selectedImage = null;
  let previewUrl = null;

  function loadStored(key, fallback) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function saveStored(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (err) {}
  }

  const messages = loadStored("chat-messages", []);

  function setPanel(open, moveFocus = true) {
    chatPanel.classList.toggle("open", open);
    chatToggle.hidden = open;
    chatToggle.setAttribute("aria-expanded", String(open));
    chatPanel.setAttribute("aria-hidden", String(!open));
    saveStored("chat-open", open);
    if (moveFocus && open) input.focus();
    if (moveFocus && !open) chatToggle.focus();
  }

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inlineMarkdown(s) {
    return s
      .split(/(`[^`]+`)/)
      .map((part) => {
        if (part.length > 1 && part[0] === "`" && part[part.length - 1] === "`") {
          return "<code>" + part.slice(1, -1) + "</code>";
        }
        return part
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
          .replace(
            /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
            '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
          );
      })
      .join("");
  }

  function renderMarkdown(text) {
    const blocks = [];
    let src = text.replace(/```[\w-]*\n?([\s\S]*?)```/g, (m, code) => {
      blocks.push(code.replace(/\n$/, ""));
      return "\u0000" + (blocks.length - 1) + "\u0000";
    });
    if (typeof window.latexToText === "function") {
      src = src
        .split(/(`[^`]+`)/)
        .map((p) => (p.length > 1 && p[0] === "`" && p[p.length - 1] === "`" ? p : window.latexToText(p)))
        .join("");
    }
    src = escapeHtml(src).replace(/\u0000(\d+)\u0000/g, "\n\u0000$1\u0000\n");

    let html = "";
    let list = null;
    let para = [];

    function flushPara() {
      if (para.length) {
        html += "<p>" + inlineMarkdown(para.join("<br>")) + "</p>";
        para = [];
      }
    }

    function closeList() {
      if (list) {
        html += "</" + list + ">";
        list = null;
      }
    }

    function addItem(type, content) {
      flushPara();
      if (list !== type) {
        closeList();
        html += "<" + type + ">";
        list = type;
      }
      html += "<li>" + inlineMarkdown(content) + "</li>";
    }

    src.split("\n").forEach((line) => {
      const t = line.trim();
      let m;
      if ((m = t.match(/^\u0000(\d+)\u0000$/))) {
        flushPara();
        closeList();
        html += "<pre><code>" + escapeHtml(blocks[Number(m[1])]) + "</code></pre>";
      } else if (!t) {
        flushPara();
        closeList();
      } else if (/^(-{3,}|\*{3,})$/.test(t)) {
        flushPara();
        closeList();
        html += "<hr>";
      } else if ((m = t.match(/^(#{1,6})\s+(.*)$/))) {
        flushPara();
        closeList();
        html += '<p class="md-heading">' + inlineMarkdown(m[2]) + "</p>";
      } else if ((m = t.match(/^[*-]\s+(.*)$/))) {
        addItem("ul", m[1]);
      } else if ((m = t.match(/^\d+[.)]\s+(.*)$/))) {
        addItem("ol", m[1]);
      } else {
        closeList();
        para.push(t);
      }
    });
    flushPara();
    closeList();
    return html;
  }

  function renderMessage(className, label, text, imageUrl) {
    const div = document.createElement("div");
    div.className = className;
    const strong = document.createElement("strong");
    strong.textContent = label + " ";
    div.appendChild(strong);
    if (className === "ai") {
      const body = document.createElement("div");
      body.className = "md";
      body.innerHTML = renderMarkdown(text);
      div.appendChild(body);
    } else {
      div.appendChild(document.createTextNode(text));
    }
    if (imageUrl) {
      const img = document.createElement("img");
      img.className = "chat-image";
      img.src = imageUrl;
      img.alt = "Uploaded image";
      div.appendChild(img);
    }
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function addMessage(className, label, text, imageUrl) {
    renderMessage(className, label, text, imageUrl);
    const storedText = imageUrl ? (text ? text + " " : "") + "[image attached]" : text;
    messages.push({ className, label, text: storedText });
    saveStored("chat-messages", messages);
  }

  let thinkingEl = null;

  function showThinking() {
    hideThinking();
    thinkingEl = document.createElement("div");
    thinkingEl.className = "ai thinking";
    thinkingEl.setAttribute("role", "status");
    thinkingEl.innerHTML =
      '<span class="thinking-text">Thinking<span class="dots"><span>.</span><span>.</span><span>.</span></span></span>' +
      '<div class="loading-bar"><span></span></div>';
    chatBox.appendChild(thinkingEl);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function hideThinking() {
    if (thinkingEl) {
      thinkingEl.remove();
      thinkingEl = null;
    }
  }

  function createAiMessage() {
    const div = document.createElement("div");
    div.className = "ai";
    const strong = document.createElement("strong");
    strong.textContent = "AI: ";
    div.appendChild(strong);
    const body = document.createElement("div");
    body.className = "md";
    div.appendChild(body);
    chatBox.appendChild(div);
    return body;
  }

  async function readReply(res) {
    const marker = "[[ERROR]]";
    let text = "";
    let body = null;

    if (res.body && typeof res.body.getReader === "function") {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        const visible = text.split(marker)[0];
        if (visible.trim()) {
          if (!body) {
            hideThinking();
            body = createAiMessage();
          }
          body.innerHTML = renderMarkdown(visible);
          chatBox.scrollTop = chatBox.scrollHeight;
        }
      }
      text += decoder.decode();
    } else {
      text = await res.text();
    }
    hideThinking();

    const parts = text.split(marker);
    const reply = parts[0].trim();
    if (reply) {
      if (!body) body = createAiMessage();
      body.innerHTML = renderMarkdown(reply);
      messages.push({ className: "ai", label: "AI:", text: reply });
      saveStored("chat-messages", messages);
    }
    if (parts.length > 1) {
      addMessage("ai error", "Error:", parts[1].trim() || "Something went wrong. Please try again.");
    } else if (!reply) {
      addMessage("ai error", "Error:", "The assistant didn't return an answer. Please try again.");
    }
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function clearImage() {
    selectedImage = null;
    imageInput.value = "";
    previewBox.hidden = true;
    previewImg.removeAttribute("src");
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrl = null;
    }
  }

  function selectImage(file) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      addMessage("ai error", "Error:", "Please choose a PNG, JPEG or WebP image.");
      clearImage();
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      addMessage("ai error", "Error:", "Image is too large. Maximum size is 5 MB.");
      clearImage();
      return;
    }
    clearImage();
    selectedImage = file;
    previewUrl = URL.createObjectURL(file);
    previewImg.src = previewUrl;
    previewBox.hidden = false;
    input.focus();
  }

  async function sendMessage() {
    const message = input.value.trim();
    const image = selectedImage;
    if (!message && !image) return;

    const recentHistory = messages
      .filter((m) => m.className === "user" || m.className === "ai")
      .slice(-12)
      .map((m) => ({
        role: m.className === "user" ? "user" : "assistant",
        content: m.text
      }));

    addMessage("user", "You:", message, image ? URL.createObjectURL(image) : null);
    input.value = "";
    clearImage();
    input.disabled = true;
    sendBtn.disabled = true;

    try {
      showThinking();
      const formData = new FormData();
      formData.append("message", message);
      formData.append("history", JSON.stringify(recentHistory));
      if (image) {
        const small = typeof window.resizeImage === "function" ? await window.resizeImage(image) : image;
        formData.append("image", small, "image." + (small.type === "image/jpeg" ? "jpg" : "png"));
      }
      const res = await fetch("/chat", {
        method: "POST",
        body: formData
      });
      if (!res.ok) {
        hideThinking();
        const data = await res.json().catch(() => ({}));
        addMessage("ai error", "Error:", data.error || "Something went wrong. Please try again.");
      } else {
        await readReply(res);
      }
    } catch (err) {
      addMessage("ai error", "Error:", "Couldn't reach the server. Check your connection and try again.");
    } finally {
      hideThinking();
      input.disabled = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  messages.forEach((m) => renderMessage(m.className, m.label, m.text));

  sendBtn.addEventListener("click", sendMessage);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  });
  if (attachBtn && imageInput) {
    attachBtn.addEventListener("click", () => imageInput.click());
    imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];
      if (file) selectImage(file);
    });
  }
  if (previewRemove) {
    previewRemove.addEventListener("click", clearImage);
  }
  chatToggle.addEventListener("click", () => setPanel(true));
  chatClose.addEventListener("click", () => setPanel(false));
  chatPanel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setPanel(false);
    }
  });
  setPanel(loadStored("chat-open", false), false);
})();

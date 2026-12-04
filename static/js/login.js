const loginForm = document.querySelector("#login-form");
const loginSubmit = document.querySelector("#login-submit");
const loginFeedback = document.querySelector("#login-feedback");
const passwordInput = document.querySelector("#login-password");
const passwordToggle = document.querySelector("[data-password-toggle]");

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", () => {
        const show = passwordInput.type === "password";
        passwordInput.type = show ? "text" : "password";
        passwordToggle.setAttribute("aria-pressed", String(show));
        passwordToggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const formData = new FormData(loginForm);
        const email = String(formData.get("email") || "").trim();
        const password = String(formData.get("password") || "");

        if (!email || !password) {
            loginFeedback.textContent = "Please enter your email and password.";
            loginFeedback.hidden = false;
            return;
        }

        if (loginSubmit) {
            loginSubmit.disabled = true;
        }
        loginFeedback.hidden = true;

        try {
            const response = await fetch(loginForm.getAttribute("action") || "/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                loginFeedback.textContent = data.error || "Invalid email or password.";
                loginFeedback.hidden = false;
                return;
            }

            window.location.href = data.next_url || "/teacher-dashboard";
        } catch (_err) {
            loginFeedback.textContent = "Network error while logging in. Please try again.";
            loginFeedback.hidden = false;
        } finally {
            if (loginSubmit) {
                loginSubmit.disabled = false;
            }
        }
    });
}

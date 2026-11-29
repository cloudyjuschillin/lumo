const loginForm = document.querySelector("#login-form");
const loginSubmit = document.querySelector("#login-submit");
const loginFeedback = document.querySelector("#login-feedback");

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

            window.location.href = data.next_url || "/account";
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

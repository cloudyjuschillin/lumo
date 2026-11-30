const signupForm = document.querySelector("#signup-form");
const submitButton = document.querySelector("#signup-submit");
const successPanel = document.querySelector("#signup-success");
const successCopy = document.querySelector("#success-copy");
const profileFeedback = document.querySelector("#profile-feedback");
const nextStepLink = document.querySelector("#success-next-step");
const createAnotherButton = document.querySelector("#create-another");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("[data-password-toggle]");
let submittedName = "";
let submittedRoleKey = "learnerRole";
let submittedRoleFallback = "learner";

function translate(key, fallback, values) {
    return typeof window.lumoTranslate === "function"
        ? window.lumoTranslate(key, values)
        : fallback;
}

function syncPasswordToggle() {
    if (!passwordInput || !passwordToggle) {
        return;
    }
    const isVisible = passwordInput.type === "text";
    const label = isVisible
        ? translate("hidePassword", "Hide password")
        : translate("showPassword", "Show password");
    passwordToggle.setAttribute("aria-pressed", String(isVisible));
    passwordToggle.setAttribute("aria-label", label);
}

if (passwordInput && passwordToggle) {
    syncPasswordToggle();
    passwordToggle.addEventListener("click", () => {
        passwordInput.type = passwordInput.type === "password" ? "text" : "password";
        syncPasswordToggle();
    });
}

function renderSuccess() {
    const role = translate(submittedRoleKey, submittedRoleFallback);
    successCopy.textContent = translate("signupSuccessMessage",
        `Thanks, ${submittedName}. Your ${role} profile is saved and your next step is ready.`,
        { name: submittedName, role });
}

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(signupForm);
    const fullName = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const role = String(formData.get("role") || "Learner");
    const interest = String(formData.get("interest") || "");
    const validInterests = ["digital", "learning", "educators", "wellbeing"];

    if (!fullName || !email || password.length < 6 || !validInterests.includes(interest)) {
        profileFeedback.textContent = password.length > 0 && password.length < 6
            ? "Password must be at least 6 characters."
            : translate("profileNameRequired", "Enter your name, email, password (6+ chars), and a learning interest.");
        profileFeedback.hidden = false;
        return;
    }

    if (submitButton) {
        submitButton.disabled = true;
    }
    profileFeedback.hidden = true;

    try {
        const response = await fetch(signupForm.getAttribute("action") || "/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: fullName, email, password, role, interest }),
        });
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            profileFeedback.textContent = data.error || "Could not create your profile. Please try again.";
            profileFeedback.hidden = false;
            return;
        }

        submittedName = fullName.split(/\s+/)[0];
        submittedRoleKey = role === "Teacher" ? "teacherRole" : role === "Mentor" ? "mentorRole" : "learnerRole";
        submittedRoleFallback = role.toLowerCase();
        nextStepLink.href = data.next_url || `/?category=${encodeURIComponent(interest)}#find-support`;
        renderSuccess();
        signupForm.hidden = true;
        successPanel.hidden = false;
        successPanel.focus();
    } catch (_err) {
        profileFeedback.textContent = "Network error while saving your profile. Please try again.";
        profileFeedback.hidden = false;
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
        }
    }
});

createAnotherButton.addEventListener("click", () => {
    signupForm.reset();
    if (passwordInput) {
        passwordInput.type = "password";
        syncPasswordToggle();
    }
    profileFeedback.textContent = "";
    profileFeedback.hidden = true;
    successPanel.hidden = true;
    signupForm.hidden = false;
    document.querySelector("#full-name").focus();
});

window.addEventListener("lumo-language-change", () => {
    syncPasswordToggle();
    if (!successPanel.hidden) {
        renderSuccess();
    }
});

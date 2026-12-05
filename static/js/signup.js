const signupForm = document.querySelector("#signup-form");
const submitButton = document.querySelector("#signup-submit");
const successPanel = document.querySelector("#signup-success");
const successCopy = document.querySelector("#success-copy");
const profileFeedback = document.querySelector("#profile-feedback");
const nextStepLink = document.querySelector("#success-next-step");
const createAnotherButton = document.querySelector("#create-another");
const nameInput = document.querySelector("#full-name");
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

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", () => {
        const show = passwordInput.type === "password";
        passwordInput.type = show ? "text" : "password";
        passwordToggle.setAttribute("aria-pressed", String(show));
        passwordToggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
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
        nameInput.setAttribute("aria-invalid", "true");
        nameInput.focus();
        return;
    }

    nameInput.removeAttribute("aria-invalid");
    profileFeedback.hidden = true;
    if (submitButton) {
        submitButton.disabled = true;
    }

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
        if (role === "Teacher") {
            nextStepLink.href = data.account_url || "/teacher-dashboard";
            nextStepLink.querySelector("span:first-child").textContent = "Open teacher dashboard";
        } else {
            nextStepLink.href = data.next_url || `/?category=${encodeURIComponent(interest)}#find-support`;
            nextStepLink.querySelector("span:first-child").textContent = translate("signupRecommendedResources", "Explore matching resources");
        }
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
    if (passwordInput && passwordToggle) {
        passwordInput.type = "password";
        passwordToggle.setAttribute("aria-pressed", "false");
        passwordToggle.setAttribute("aria-label", "Show password");
    }
    nameInput.removeAttribute("aria-invalid");
    profileFeedback.textContent = "";
    profileFeedback.hidden = true;
    successPanel.hidden = true;
    signupForm.hidden = false;
    nextStepLink.querySelector("span:first-child").textContent =
        translate("signupRecommendedResources", "Explore matching resources");
    document.querySelector("#full-name").focus();
});

nameInput.addEventListener("input", () => {
    if (!nameInput.value.trim()) return;
    nameInput.removeAttribute("aria-invalid");
    profileFeedback.textContent = "";
    profileFeedback.hidden = true;
});

window.addEventListener("lumo-language-change", () => {
    if (!successPanel.hidden) {
        renderSuccess();
    }
});

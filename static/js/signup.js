const signupForm = document.querySelector("#signup-form");
const successPanel = document.querySelector("#signup-success");
const successCopy = document.querySelector("#success-copy");
const profileFeedback = document.querySelector("#profile-feedback");
const nextStepLink = document.querySelector("#success-next-step");
const createAnotherButton = document.querySelector("#create-another");
let submittedName = "";
let submittedRoleKey = "learnerRole";
let submittedRoleFallback = "learner";

function translate(key, fallback, values) {
    return typeof window.lumoTranslate === "function"
        ? window.lumoTranslate(key, values)
        : fallback;
}

function renderSuccess() {
    const role = translate(submittedRoleKey, submittedRoleFallback);
    successCopy.textContent = translate("signupSuccessMessage",
        `Thanks, ${submittedName}. Your ${role} preview is ready. No account was created and no data was sent.`,
        { name: submittedName, role });
}

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(signupForm);
    submittedName = String(formData.get("name") || "").trim().split(/\s+/)[0];
    const role = String(formData.get("role") || "Learner");
    const interest = String(formData.get("interest") || "");
    const validInterests = ["digital", "learning", "educators", "wellbeing"];

    if (!submittedName || !validInterests.includes(interest)) {
        profileFeedback.textContent = translate("profileNameRequired", "Enter your name and choose a learning interest.");
        profileFeedback.hidden = false;
        return;
    }

    submittedRoleKey = role === "Teacher" ? "teacherRole" : role === "Mentor" ? "mentorRole" : "learnerRole";
    submittedRoleFallback = role.toLowerCase();
    if (role === "Teacher") {
        nextStepLink.href = `teacher-dashboard?name=${encodeURIComponent(submittedName)}`;
        nextStepLink.querySelector("span:first-child").textContent = "Open teacher dashboard";
    } else {
        nextStepLink.href = `human-development.html?category=${encodeURIComponent(interest)}#find-support`;
        nextStepLink.querySelector("span:first-child").textContent = translate("signupRecommendedResources", "Explore matching resources");
    }
    renderSuccess();
    profileFeedback.hidden = true;
    signupForm.hidden = true;
    successPanel.hidden = false;
    successPanel.focus();
});

createAnotherButton.addEventListener("click", () => {
    signupForm.reset();
    profileFeedback.textContent = "";
    profileFeedback.hidden = true;
    successPanel.hidden = true;
    signupForm.hidden = false;
    nextStepLink.querySelector("span:first-child").textContent =
        translate("signupRecommendedResources", "Explore matching resources");
    document.querySelector("#full-name").focus();
});

window.addEventListener("lumo-language-change", () => {
    if (!successPanel.hidden) {
        renderSuccess();
    }
});

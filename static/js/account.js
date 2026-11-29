const accountForm = document.querySelector("#account-form");
const accountSubmit = document.querySelector("#account-submit");
const accountFeedback = document.querySelector("#account-feedback");
const resourcesLink = document.querySelector("#account-resources-link");

if (accountForm) {
    accountForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const formData = new FormData(accountForm);
        const name = String(formData.get("name") || "").trim();
        const role = String(formData.get("role") || "Learner");
        const interest = String(formData.get("interest") || "digital");

        if (!name) {
            accountFeedback.textContent = "Please enter your name.";
            accountFeedback.hidden = false;
            return;
        }

        if (accountSubmit) {
            accountSubmit.disabled = true;
        }
        accountFeedback.hidden = true;

        try {
            const response = await fetch(accountForm.getAttribute("action") || "/account", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, role, interest }),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                accountFeedback.textContent = data.error || "Could not update your profile.";
                accountFeedback.hidden = false;
                return;
            }

            if (resourcesLink && data.profile) {
                resourcesLink.href = `/?category=${encodeURIComponent(data.profile.interest)}#find-support`;
            }
            accountFeedback.textContent = "Profile updated!";
            accountFeedback.style.color = "#527733";
            accountFeedback.hidden = false;
        } catch (_err) {
            accountFeedback.textContent = "Network error while saving changes.";
            accountFeedback.hidden = false;
        } finally {
            if (accountSubmit) {
                accountSubmit.disabled = false;
            }
        }
    });
}

const params = new URLSearchParams(window.location.search);
const name = (params.get("name") || "").trim();

if (name) {
    const firstName = name.split(/\s+/)[0];
    document.getElementById("teacher-name").textContent = firstName;
    document.getElementById("sidebar-name").textContent = firstName;
    document.getElementById("sidebar-avatar").textContent = firstName.charAt(0).toUpperCase();
    document.getElementById("topbar-avatar").textContent = firstName.charAt(0).toUpperCase();
}

const sidebar = document.querySelector(".teacher-sidebar");
const menuButton = document.querySelector(".mobile-menu");
const searchInput = document.querySelector("#dashboard-search");
const searchStatus = document.querySelector("#dashboard-search-status");
const emptyResults = document.querySelector("#dashboard-empty-results");
const feedback = document.querySelector("#dashboard-feedback");
const profileButton = document.querySelector("#sidebar-profile-button");
const accountMenu = document.querySelector("#account-menu");

function setAccountMenuOpen(open) {
    accountMenu.hidden = !open;
    profileButton.setAttribute("aria-expanded", String(open));
}

profileButton.addEventListener("click", (event) => {
    event.stopPropagation();
    setAccountMenuOpen(accountMenu.hidden);
});

document.addEventListener("click", (event) => {
    if (!accountMenu.hidden && !accountMenu.contains(event.target) && !profileButton.contains(event.target)) {
        setAccountMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accountMenu.hidden) {
        setAccountMenuOpen(false);
        profileButton.focus();
    }
});

function showDashboardFeedback(message) {
    feedback.textContent = message;
    feedback.hidden = false;
}

if (searchInput) {
    const searchableItems = [
        ...document.querySelectorAll(".class-row"),
        ...document.querySelectorAll(".review-list article")
    ];

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLocaleLowerCase();
        let classCount = 0;
        let assignmentCount = 0;

        searchableItems.forEach((item) => {
            const matches = !query || item.textContent.toLocaleLowerCase().includes(query);
            item.hidden = !matches;
            if (matches && item.matches(".class-row")) classCount += 1;
            if (matches && item.matches(".review-list article")) assignmentCount += 1;
        });

        const classLabel = classCount === 1 ? "class" : "classes";
        const assignmentLabel = assignmentCount === 1 ? "assignment" : "assignments";
        const resultCount = classCount + assignmentCount;
        searchStatus.textContent = query && resultCount > 0
            ? `Showing ${classCount} ${classLabel} and ${assignmentCount} ${assignmentLabel}.`
            : "";
        emptyResults.hidden = !query || resultCount > 0;
    });
}

document.querySelector("#new-class-button").addEventListener("click", () => {
    showDashboardFeedback("Class creation is not connected in this preview.");
});

document.querySelectorAll(".panel-link, .class-row button, .topbar-actions button, .quick-actions button").forEach((button) => {
    button.addEventListener("click", () => {
        showDashboardFeedback("This dashboard is a preview; this action is not connected yet.");
    });
});

document.querySelector(".activity-panel select").addEventListener("change", () => {
    showDashboardFeedback("The chart shows sample weekly activity; changing the period is not connected in this preview.");
});

function setSidebarOpen(open) {
    sidebar.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuButton.addEventListener("click", () => {
    setSidebarOpen(!sidebar.classList.contains("open"));
});

document.addEventListener("click", (event) => {
    if (!sidebar.classList.contains("open")) return;
    if (sidebar.contains(event.target) || menuButton.contains(event.target)) return;
    setSidebarOpen(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("open")) {
        setSidebarOpen(false);
        menuButton.focus();
    }
});

document.querySelectorAll(".teacher-nav a").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".teacher-nav a").forEach((item) => {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        });
        link.classList.add("active");
        link.setAttribute("aria-current", "location");
        setSidebarOpen(false);
    });
});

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

menuButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".teacher-nav a").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".teacher-nav a").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
        sidebar.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

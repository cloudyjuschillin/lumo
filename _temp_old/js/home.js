(function () {
    "use strict";

    var routeForm = document.getElementById("route-form");
    var routeResult = document.getElementById("route-result");
    var instructorForm = document.getElementById("instructor-form");
    var coursePreview = document.getElementById("course-preview");
    var workshopFeedback = document.getElementById("workshop-feedback");
    var routeStorageKey = "lumo-learning-route";
    var workshopStorageKey = "lumo-saved-workshops";
    var savedWorkshops = [];
    var currentRoute = null;
    var currentCourse = null;

    function translate(key, values) {
        return typeof window.lumoTranslate === "function"
            ? window.lumoTranslate(key, values)
            : key;
    }

    function readLocal(key, fallback) {
        try {
            var value = localStorage.getItem(key);
            return value === null ? fallback : JSON.parse(value);
        } catch (error) {
            console.error("Could not read local learning data.", error);
            return fallback;
        }
    }

    function writeLocal(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error("Could not save local learning data.", error);
            return false;
        }
    }

    function renderRoute() {
        if (!currentRoute) {
            routeResult.hidden = true;
            return;
        }

        var goalSelect = routeForm.elements.goal;
        var timeSelect = routeForm.elements.time;
        goalSelect.value = currentRoute.goal;
        timeSelect.value = currentRoute.time;

        var title = document.createElement("strong");
        title.textContent = translate("routeResultTitle");
        var description = document.createElement("p");
        description.textContent = translate("routeResult", {
            goal: goalSelect.options[goalSelect.selectedIndex].text,
            time: timeSelect.options[timeSelect.selectedIndex].text
        });
        var link = document.createElement("a");
        link.href = "human-development.html?category=" + encodeURIComponent(currentRoute.goal) + "#find-support";
        link.textContent = translate("routeLink");
        routeResult.replaceChildren(title, description, link);
        routeResult.hidden = false;
    }

    function renderCoursePreview() {
        if (!currentCourse) {
            coursePreview.hidden = true;
            return;
        }

        var title = document.createElement("strong");
        title.textContent = currentCourse.title;
        var topic = instructorForm.elements.topic;
        topic.value = currentCourse.topic;
        var label = document.createElement("span");
        label.textContent = topic.options[topic.selectedIndex].text;
        var note = document.createElement("p");
        note.textContent = translate("previewOnly");
        coursePreview.replaceChildren(title, label, note);
        coursePreview.hidden = false;
    }

    function renderWorkshopButtons() {
        document.querySelectorAll(".workshop-save").forEach(function (button) {
            var isSaved = savedWorkshops.indexOf(button.dataset.workshop) !== -1;
            button.setAttribute("aria-pressed", String(isSaved));
            button.textContent = translate(isSaved ? "removeWorkshop" : "saveWorkshop");
        });
    }

    routeForm.addEventListener("submit", function (event) {
        event.preventDefault();
        currentRoute = {
            goal: routeForm.elements.goal.value,
            time: routeForm.elements.time.value
        };
        if (!writeLocal(routeStorageKey, currentRoute)) {
            routeResult.textContent = translate("homeStorageError");
            routeResult.hidden = false;
            return;
        }
        renderRoute();
    });

    instructorForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var title = instructorForm.elements.title.value.trim();
        if (!title) return;
        currentCourse = {
            title: title,
            topic: instructorForm.elements.topic.value
        };
        renderCoursePreview();
    });

    document.querySelectorAll(".workshop-save").forEach(function (button) {
        button.addEventListener("click", function () {
            var id = button.dataset.workshop;
            var wasSaved = savedWorkshops.indexOf(id) !== -1;
            var nextSaved = wasSaved
                ? savedWorkshops.filter(function (savedId) { return savedId !== id; })
                : savedWorkshops.concat(id);

            if (!writeLocal(workshopStorageKey, nextSaved)) {
                workshopFeedback.textContent = translate("homeStorageError");
                return;
            }
            savedWorkshops = nextSaved;
            workshopFeedback.textContent = translate(wasSaved ? "workshopRemovedFeedback" : "workshopSavedFeedback");
            renderWorkshopButtons();
        });
    });

    window.addEventListener("lumo-language-change", function () {
        renderRoute();
        renderCoursePreview();
        renderWorkshopButtons();
    });

    var storedRoute = readLocal(routeStorageKey, null);
    if (storedRoute && ["digital", "learning", "educators", "wellbeing"].indexOf(storedRoute.goal) !== -1 &&
        ["1", "3", "5"].indexOf(String(storedRoute.time)) !== -1) {
        currentRoute = { goal: storedRoute.goal, time: String(storedRoute.time) };
    }
    var storedWorkshops = readLocal(workshopStorageKey, []);
    if (Array.isArray(storedWorkshops)) {
        savedWorkshops = storedWorkshops.filter(function (id) {
            return ["digital", "portfolio", "lesson"].indexOf(id) !== -1;
        });
    }
    renderRoute();
    renderWorkshopButtons();
})();

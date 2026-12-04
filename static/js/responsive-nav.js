(function () {
    "use strict";

    if (document.body.matches(".lumo-explore, .human-development")) {
        document.querySelectorAll(".language-picker").forEach(function (picker) {
            var select = picker.querySelector("#language-picker");
            var label = picker.querySelector(".sr-only");
            if (!select || !label || !select.options.length) return;

            var trigger = document.createElement("button");
            trigger.type = "button";
            trigger.className = "language-picker-trigger";
            trigger.setAttribute("aria-haspopup", "listbox");
            trigger.setAttribute("aria-expanded", "false");

            var currentLabel = document.createElement("span");
            currentLabel.className = "language-picker-value";
            currentLabel.id = select.id + "-current";

            var globe = document.createElement("span");
            globe.className = "language-picker-globe";
            globe.setAttribute("aria-hidden", "true");

            var chevron = document.createElement("span");
            chevron.className = "language-picker-chevron";
            chevron.setAttribute("aria-hidden", "true");

            trigger.setAttribute("aria-labelledby", label.id + " " + currentLabel.id);
            trigger.append(globe, currentLabel, chevron);

            var listbox = document.createElement("div");
            listbox.className = "language-picker-menu";
            listbox.id = select.id + "-menu";
            listbox.setAttribute("role", "listbox");
            listbox.setAttribute("aria-labelledby", label.id);
            listbox.hidden = true;
            trigger.setAttribute("aria-controls", listbox.id);

            var choices = Array.prototype.map.call(select.options, function (option) {
                var choice = document.createElement("button");
                choice.type = "button";
                choice.className = "language-picker-option";
                choice.setAttribute("role", "option");
                choice.setAttribute("aria-selected", "false");
                choice.tabIndex = -1;
                choice.dataset.languageValue = option.value;
                choice.textContent = option.textContent.trim();
                listbox.appendChild(choice);
                return choice;
            });

            picker.append(trigger, listbox);
            select.hidden = true;
            select.tabIndex = -1;
            select.setAttribute("aria-hidden", "true");

            var closeTimer;
            var closeDelay = window.matchMedia &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160;

            function syncSelection() {
                var selectedOption = select.options[select.selectedIndex];
                if (!selectedOption) return;

                currentLabel.textContent = selectedOption.textContent.trim();
                choices.forEach(function (choice) {
                    var selected = choice.dataset.languageValue === select.value;
                    choice.setAttribute("aria-selected", String(selected));
                    choice.classList.toggle("is-selected", selected);
                });
            }

            function focusChoice(index) {
                var wrappedIndex = (index + choices.length) % choices.length;
                choices[wrappedIndex].focus();
            }

            function openMenu(focusIndex) {
                window.clearTimeout(closeTimer);
                listbox.hidden = false;
                listbox.classList.remove("is-closing");
                listbox.classList.add("is-open");
                trigger.setAttribute("aria-expanded", "true");

                if (typeof focusIndex === "number") {
                    focusChoice(focusIndex);
                } else {
                    var selectedIndex = choices.findIndex(function (choice) {
                        return choice.dataset.languageValue === select.value;
                    });
                    focusChoice(Math.max(0, selectedIndex));
                }
            }

            function closeMenu(returnFocus) {
                if (listbox.hidden) return;

                window.clearTimeout(closeTimer);
                trigger.setAttribute("aria-expanded", "false");
                listbox.classList.remove("is-open");
                listbox.classList.add("is-closing");
                if (returnFocus) trigger.focus();

                closeTimer = window.setTimeout(function () {
                    if (trigger.getAttribute("aria-expanded") === "false") {
                        listbox.hidden = true;
                        listbox.classList.remove("is-closing");
                    }
                }, closeDelay);
            }

            trigger.addEventListener("click", function () {
                if (trigger.getAttribute("aria-expanded") === "true") {
                    closeMenu(false);
                } else {
                    openMenu();
                }
            });

            trigger.addEventListener("keydown", function (event) {
                if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                event.preventDefault();
                openMenu(event.key === "ArrowUp" ? choices.length - 1 : 0);
            });

            listbox.addEventListener("click", function (event) {
                var choice = event.target.closest(".language-picker-option");
                if (!choice || !listbox.contains(choice)) return;

                select.value = choice.dataset.languageValue;
                select.dispatchEvent(new Event("change", { bubbles: true }));
                syncSelection();
                closeMenu(true);
            });

            listbox.addEventListener("keydown", function (event) {
                var currentIndex = choices.indexOf(document.activeElement);
                if (event.key === "ArrowDown") {
                    event.preventDefault();
                    focusChoice(currentIndex + 1);
                } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    focusChoice(currentIndex - 1);
                } else if (event.key === "Home") {
                    event.preventDefault();
                    focusChoice(0);
                } else if (event.key === "End") {
                    event.preventDefault();
                    focusChoice(choices.length - 1);
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    closeMenu(true);
                } else if (event.key === "Tab") {
                    window.setTimeout(function () {
                        closeMenu(false);
                    }, 0);
                }
            });

            document.addEventListener("pointerdown", function (event) {
                if (!picker.contains(event.target)) closeMenu(false);
            });

            select.addEventListener("change", syncSelection);
            window.addEventListener("lumo-language-change", syncSelection);
            syncSelection();
        });
    }

    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-menu]");
    if (!toggle || !menu) return;

    var desktopQuery = window.matchMedia("(min-width: 961px)");

    function setOpen(open) {
        menu.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("nav-menu-open", open);
    }

    toggle.addEventListener("click", function () {
        setOpen(!menu.classList.contains("is-open"));
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (!desktopQuery.matches) {
                setOpen(false);
            }
        });
    });

    document.addEventListener("click", function (event) {
        if (!menu.classList.contains("is-open")) return;
        if (menu.contains(event.target) || toggle.contains(event.target)) return;
        setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
            setOpen(false);
            toggle.focus();
        }
    });

    function handleBreakpointChange(event) {
        if (event.matches && menu.classList.contains("is-open")) {
            setOpen(false);
        }
    }

    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", handleBreakpointChange);
    } else if (typeof desktopQuery.addListener === "function") {
        desktopQuery.addListener(handleBreakpointChange);
    }
})();

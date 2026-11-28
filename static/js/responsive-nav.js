(function () {
    "use strict";

    var header = document.querySelector("header");
    var nav = header ? header.querySelector("nav") : null;
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-menu]");
    if (!header || !nav || !toggle || !menu) return;

    var desktopQuery = window.matchMedia("(min-width: 1025px)");
    var backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    header.parentNode.insertBefore(backdrop, header);

    function getMenuLinks() {
        return Array.prototype.slice.call(menu.querySelectorAll("a[href]"));
    }

    function updateNavMetrics() {
        var height = header.getBoundingClientRect().height;
        if (height > 0) {
            document.documentElement.style.setProperty("--nav-height", Math.round(height) + "px");
        }
        header.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    function isMenuMode() {
        return !desktopQuery.matches || header.classList.contains("is-nav-collapsed");
    }

    function setOpen(open) {
        var next = Boolean(open) && isMenuMode();
        menu.classList.toggle("is-open", next);
        backdrop.classList.toggle("is-active", next);
        toggle.setAttribute("aria-expanded", String(next));
        toggle.setAttribute("aria-label", next ? "Close navigation menu" : "Open navigation menu");
        document.body.classList.toggle("nav-menu-open", next);
        updateNavMetrics();
    }

    function checkDesktopOverflow() {
        if (!desktopQuery.matches) {
            if (header.classList.contains("is-nav-collapsed")) {
                header.classList.remove("is-nav-collapsed");
            }
            return;
        }

        var wasOpen = menu.classList.contains("is-open");
        if (wasOpen) {
            setOpen(false);
        }

        header.classList.remove("is-nav-collapsed");

        var overflows = nav.scrollWidth > nav.clientWidth + 2;
        if (!overflows) {
            var desktopLinks = menu.querySelectorAll("li:not(.nav-mobile-cta) > a");
            for (var i = 0; i < desktopLinks.length; i++) {
                var link = desktopLinks[i];
                if (link.getClientRects().length > 1 || link.offsetHeight > 46) {
                    overflows = true;
                    break;
                }
            }
        }

        header.classList.toggle("is-nav-collapsed", overflows);
        updateNavMetrics();
    }

    toggle.addEventListener("click", function (event) {
        var opening = !menu.classList.contains("is-open");
        setOpen(opening);
        if (opening && event.detail === 0) {
            var firstLink = getMenuLinks()[0];
            if (firstLink) {
                window.requestAnimationFrame(function () {
                    firstLink.focus();
                });
            }
        }
    });

    backdrop.addEventListener("click", function () {
        setOpen(false);
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (isMenuMode()) {
                setOpen(false);
            }
            var href = link.getAttribute("href");
            if (href && href.charAt(0) === "#") {
                setActiveHash(href);
            }
        });
    });

    document.addEventListener("click", function (event) {
        if (!menu.classList.contains("is-open")) return;
        if (menu.contains(event.target) || toggle.contains(event.target)) return;
        setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
        if (!menu.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            setOpen(false);
            toggle.focus();
            return;
        }

        if (event.key === "Tab") {
            var links = getMenuLinks();
            if (!links.length) return;
            var first = links[0];
            var last = links[links.length - 1];

            if (document.activeElement === toggle && !event.shiftKey) {
                event.preventDefault();
                first.focus();
            } else if (document.activeElement === toggle && event.shiftKey) {
                event.preventDefault();
                last.focus();
            } else if (document.activeElement === first && event.shiftKey) {
                event.preventDefault();
                toggle.focus();
            } else if (document.activeElement === last && !event.shiftKey) {
                event.preventDefault();
                toggle.focus();
            }
        }
    });

    function handleBreakpointChange() {
        if (!isMenuMode() && menu.classList.contains("is-open")) {
            setOpen(false);
        }
        checkDesktopOverflow();
    }

    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", handleBreakpointChange);
    } else if (typeof desktopQuery.addListener === "function") {
        desktopQuery.addListener(handleBreakpointChange);
    }

    // Active section scroll-spy
    var sectionLinks = [];
    var sectionMap = new Map();
    menu.querySelectorAll('li:not(.nav-mobile-cta) a[href^="#"]').forEach(function (link) {
        var id = link.getAttribute("href").slice(1);
        if (!id) return;
        var target = document.getElementById(id);
        if (target) {
            sectionLinks.push(link);
            sectionMap.set(target, link);
        }
    });

    function setActiveHash(hash) {
        sectionLinks.forEach(function (link) {
            var match = link.getAttribute("href") === hash;
            link.classList.toggle("is-active", match);
            if (match) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    if ("IntersectionObserver" in window && sectionMap.size) {
        var visibleSections = new Map();
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    visibleSections.set(entry.target, entry.intersectionRatio);
                } else {
                    visibleSections.delete(entry.target);
                }
            });

            if (window.scrollY < 80) {
                setActiveHash("");
                return;
            }

            var bestTarget = null;
            var bestRatio = -1;
            visibleSections.forEach(function (ratio, target) {
                if (ratio > bestRatio) {
                    bestRatio = ratio;
                    bestTarget = target;
                }
            });

            if (bestTarget) {
                setActiveHash("#" + bestTarget.id);
            }
        }, {
            rootMargin: "-20% 0px -55% 0px",
            threshold: [0, 0.2, 0.5]
        });

        sectionMap.forEach(function (_, target) {
            observer.observe(target);
        });
    }

    window.addEventListener("scroll", updateNavMetrics, { passive: true });
    window.addEventListener("resize", checkDesktopOverflow, { passive: true });
    window.addEventListener("lumo-language-change", function () {
        window.requestAnimationFrame(checkDesktopOverflow);
    });

    var languagePicker = document.getElementById("language-picker");
    if (languagePicker) {
        languagePicker.addEventListener("change", function () {
            window.requestAnimationFrame(checkDesktopOverflow);
        });
    }

    if ("ResizeObserver" in window) {
        var ro = new ResizeObserver(function () {
            updateNavMetrics();
        });
        ro.observe(header);
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(checkDesktopOverflow);
    }

    updateNavMetrics();
    checkDesktopOverflow();
})();

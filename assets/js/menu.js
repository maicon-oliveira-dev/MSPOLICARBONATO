(function () {
    "use strict";

    window.initSiteMenu = function initSiteMenu(header) {
        const button = header.querySelector(".menu-button");
        const nav = header.querySelector(".site-nav");
        if (!button || !nav) {
            return;
        }

        let desktop;

        function isOpen() {
            return button.getAttribute("aria-expanded") === "true";
        }

        function setMenuState(open) {
            button.setAttribute("aria-expanded", String(open));
            nav.hidden = !desktop && !open;
        }

        function closeMenu() {
            button.focus();
            setMenuState(false);
        }

        function syncLayout() {
            const mode = getComputedStyle(header).getPropertyValue("--navigation-mode").trim();
            const nextDesktop = mode !== "mobile";
            if (nextDesktop === desktop) {
                return;
            }

            const focusOnButton = document.activeElement === button;
            const focusInNav = nav.contains(document.activeElement);
            desktop = nextDesktop;
            setMenuState(!desktop && focusInNav);

            if (desktop && focusOnButton) {
                (nav.querySelector('[aria-current="page"]') || nav.querySelector("a[href]"))?.focus();
            }
            button.hidden = desktop;
        }

        button.addEventListener("click", () => {
            if (isOpen()) {
                closeMenu();
            } else {
                setMenuState(true);
            }
        });

        header.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && isOpen()) {
                event.preventDefault();
                closeMenu();
            }
        });

        nav.addEventListener("click", (event) => {
            if (isOpen() && event.target.closest("a[href]")) {
                closeMenu();
            }
        });

        window.addEventListener("resize", syncLayout);
        syncLayout();
    };
})();

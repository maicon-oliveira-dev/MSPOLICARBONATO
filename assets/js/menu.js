(function () {
    "use strict";

    function initSiteMenu(header) {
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

        function syncHeaderSize() {
            const compact = header.classList.contains("site-header--compact");
            header.classList.toggle("site-header--compact", window.scrollY > (compact ? 0 : 96));
        }

        window.addEventListener("scroll", syncHeaderSize, { passive: true });
        syncHeaderSize();

        if ("ResizeObserver" in window) {
            const observer = new ResizeObserver(() => {
                const height = Math.ceil(header.getBoundingClientRect().height);
                document.documentElement.style.setProperty("--site-header-height", `${height}px`);
            });
            observer.observe(header);
        }
    }

    document.documentElement.classList.add("site-menu-pending");
    document.addEventListener("DOMContentLoaded", () => {
        try {
            const header = document.querySelector(".site-header");
            if (header) {
                initSiteMenu(header);
            }
        } finally {
            document.documentElement.classList.remove("site-menu-pending");
        }
    }, { once: true });
})();

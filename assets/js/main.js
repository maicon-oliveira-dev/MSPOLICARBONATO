(function () {
    "use strict";

    const header = document.querySelector(".site-header");
    if (header) {
        window.initSiteMenu?.(header);
    }

    const footerYear = document.querySelector("[data-footer-year]");
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    const revealGroups = document.querySelectorAll(
        ".applications-section__intro, .applications-section__list, .projects-section__header, .projects-section__grid, " +
        ".about-section__content, .about-section__brand-panel, .contact-strip__layout, " +
        ".product-category__content, .product-category__media"
    );
    if (!revealGroups.length || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.12 });

    for (const group of revealGroups) {
        observer.observe(group);
    }
})();

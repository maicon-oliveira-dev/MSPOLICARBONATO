(function () {
    "use strict";

    const gallery = document.querySelector(".applications-gallery");
    const grid = gallery?.querySelector(".gallery-grid");
    if (!grid) {
        return;
    }

    const items = [...grid.querySelectorAll(".gallery-item[data-category]")];
    const filters = gallery.querySelector(".gallery-filters");
    const buttons = [...(filters?.querySelectorAll("button[data-filter]") ?? [])];
    const status = gallery.querySelector(".gallery-status");

    if (items.length && buttons.length && status) {
        for (const button of buttons) {
            button.addEventListener("click", () => {
                const category = button.dataset.filter;
                let count = 0;
                for (const item of items) {
                    item.hidden = category !== "all" && item.dataset.category !== category;
                    count += Number(!item.hidden);
                }
                for (const filter of buttons) {
                    filter.setAttribute("aria-pressed", String(filter === button));
                }
                status.textContent = count
                    ? `Exibindo ${count} ${count === 1 ? "fotografia" : "fotografias"}`
                    : "Nenhuma fotografia nesta categoria.";
            });
        }
        filters.hidden = false;
    }

    const dialog = document.querySelector(".gallery-lightbox");
    if (typeof dialog?.showModal !== "function") {
        return;
    }

    const title = dialog.querySelector(".gallery-lightbox__caption strong");
    const description = dialog.querySelector(".gallery-lightbox__caption p");
    const counter = dialog.querySelector(".gallery-lightbox__counter");
    const controls = dialog.querySelector(".gallery-lightbox__controls");
    const closeButton = dialog.querySelector("[data-close]");
    const error = dialog.querySelector(".gallery-lightbox__error");
    const directLink = error?.querySelector("a");
    if (!title || !description || !counter || !controls || !closeButton || !directLink) {
        return;
    }

    const image = document.createElement("img");
    image.className = "gallery-lightbox__image";
    image.decoding = "async";
    image.alt = "";
    image.hidden = true;
    error.before(image);

    let visibleLinks = [];
    let origin = null;
    let current = 0;
    let pointerStartedOutside = false;
    let scrollPosition = 0;

    function updatePhoto() {
        const link = visibleLinks[current];
        const item = link.closest(".gallery-item");
        const thumbnail = link.querySelector("img");
        title.textContent = item.querySelector(".gallery-item__caption strong")?.textContent ?? "";
        description.textContent = item.querySelector(".gallery-item__description")?.textContent ?? "";
        counter.textContent = `${current + 1} / ${visibleLinks.length}`;
        image.width = Number(link.dataset.width);
        image.height = Number(link.dataset.height);
        image.alt = thumbnail?.alt ?? "";
        error.hidden = true;
        image.hidden = false;
        directLink.href = link.href;
        image.src = link.href;
    }

    function step(direction) {
        if (visibleLinks.length > 1) {
            current = (current + direction + visibleLinks.length) % visibleLinks.length;
            updatePhoto();
        }
    }

    grid.addEventListener("click", (event) => {
        const link = event.target.closest("a.gallery-item__media");
        if (!link || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || origin) {
            return;
        }

        visibleLinks = items.filter((item) => !item.hidden)
            .map((item) => item.querySelector("a.gallery-item__media"))
            .filter(Boolean);
        current = visibleLinks.indexOf(link);
        if (current < 0) {
            return;
        }

        scrollPosition = window.scrollY;
        try {
            dialog.showModal();
        } catch {
            return;
        }
        event.preventDefault();
        origin = link;
        controls.hidden = visibleLinks.length < 2;
        document.documentElement.classList.add("gallery-modal-open");
        updatePhoto();
        closeButton.focus({ preventScroll: true });
    });

    image.addEventListener("error", () => {
        if (dialog.open && image.hasAttribute("src")) {
            image.hidden = true;
            error.hidden = false;
        }
    });

    controls.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-step]");
        if (button) {
            step(Number(button.dataset.step));
        }
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
        }
    });

    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("pointerdown", (event) => {
        pointerStartedOutside = event.target === dialog;
    });
    dialog.addEventListener("click", (event) => {
        if (pointerStartedOutside && event.target === dialog) {
            dialog.close();
        }
        pointerStartedOutside = false;
    });

    dialog.addEventListener("close", () => {
        document.documentElement.classList.remove("gallery-modal-open");
        image.hidden = true;
        image.removeAttribute("src");
        pointerStartedOutside = false;
        origin?.focus({ preventScroll: true });
        window.scrollTo({ top: scrollPosition, behavior: "instant" });
        origin = null;
        visibleLinks = [];
    });
})();

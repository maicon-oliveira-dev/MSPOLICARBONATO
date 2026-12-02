(function () {
    "use strict";

    const header = document.querySelector(".site-header");
    if (header) {
        window.initSiteMenu?.(header);
    }
})();

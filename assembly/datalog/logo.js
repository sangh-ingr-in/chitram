
"use strict";

const Logo = (() => {

    /* Configuration */

    const CONFIG = {
        logo: "/xml/svg/b09166d8-42af-4d25-a4fe-f2d9bcd85c55.svg",
        alt: "@ingr.in Logo",
        defaultSize: "md",

        sizes: {
            xs: "16px",
            sm: "32px",
            md: "64px",
            lg: "128px",
            xl: "256px",
            full: "100%"
        },

        maxWidth: "1024px"
    };


    /* URL Parameters */

    const params = new URLSearchParams(
        window.location.search
    );

    const get = (key, fallback = null) =>
        params.get(key) || fallback;


    /* Random Token */

    function randomToken(length = 26) {

        const chars =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
            "abcdefghijklmnopqrstuvwxyz" +
            "0123456789_+-";

        const array = new Uint32Array(length);

        crypto.getRandomValues(array);

        return Array.from(
            array,
            n => chars[n % chars.length]
        ).join("");

    }


    /* Size */

    function getSize() {

        const size = get(
            "size",
            CONFIG.defaultSize
        ).toLowerCase();

        return Object.hasOwn(CONFIG.sizes, size)
            ? size
            : CONFIG.defaultSize;

    }


    /* Dimension Validation */

    function getDimension(key, fallback) {

        const value = get(key, fallback);

        if (
            /^(auto|100%|[0-9]+(\.[0-9]+)?(px|rem|em|vw|vh|%)?)$/i
            .test(value)
        ) {
            return value;
        }

        return fallback;

    }


    /* Create Image */

    function create() {

        const size = getSize();

        const defaultDimension = CONFIG.sizes[size];

        const width = getDimension(
            "width",
            defaultDimension
        );

        const height = getDimension(
            "height",
            size === "full" ? "auto" : defaultDimension
        );

        const maxWidth = getDimension(
            "max",
            CONFIG.maxWidth
        );

        const img = document.createElement("img");

        img.src = CONFIG.logo;
        img.alt = CONFIG.alt;

        img.loading = "lazy";
        img.decoding = "async";

        img.width = 256;
        img.draggable = false;

        img.style.width = width;
        img.style.height = height;
        img.style.maxWidth = maxWidth;

        img.dataset.size = size;

        img.dataset.token = get(
            "urls",
            randomToken()
        );

        img.className = "logo-image";

        /* Error Handling */

        img.addEventListener("error", () => {

            img.classList.add("logo-error");

            console.error(
                "Logo loading failed:",
                CONFIG.logo
            );

        });

        /* Load Event */

        img.addEventListener("load", () => {

            img.classList.add("logo-loaded");

        });

        return img;

    }


    /* Initialize */

    function init(container = "#logo-container") {

        const element = document.querySelector(container);

        if (!element) {

            console.error("Logo container not found");

            return null;

        }

        const image = create();

        element.replaceChildren(image);

        return image;

    }


    /* Public API */

    return Object.freeze({
        init,
        create,
        getSize,
        randomToken
    });

})();


/* Auto Start */

Logo.init();

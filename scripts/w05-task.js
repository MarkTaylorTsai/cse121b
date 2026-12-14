// @ts-check
/* W05: fetch() - Latter-day temples with a filter */
import { TEMPLES_URL, filterTemples } from "./lib/temples.js";

/** @typedef {import("./lib/temples.js").Temple} Temple */

/**
 * Replaces the contents of `container` with one card per temple.
 * @param {HTMLElement} container
 * @param {Temple[]} temples
 */
export function displayTemples(container, temples) {
    const doc = container.ownerDocument;
    if (temples.length === 0) {
        const empty = doc.createElement("p");
        empty.textContent = "No temples match this filter.";
        container.replaceChildren(empty);
        return;
    }
    container.replaceChildren(
        ...temples.map((temple) => {
            const article = doc.createElement("article");
            const name = doc.createElement("h3");
            name.textContent = temple.templeName;
            const image = doc.createElement("img");
            image.src = temple.imageUrl;
            image.alt = `${temple.templeName}, ${temple.location}`;
            image.loading = "lazy";
            article.append(name, image);
            return article;
        }),
    );
}

/**
 * @param {typeof fetch} fetchFn
 * @returns {Promise<Temple[]>}
 */
export async function getTemples(fetchFn = fetch) {
    const response = await fetchFn(TEMPLES_URL);
    if (!response.ok) {
        throw new Error(`Could not load temples (HTTP ${response.status})`);
    }
    return /** @type {Temple[]} */ (await response.json());
}

/** @type {HTMLElement | null} */
const templesElement = typeof document !== "undefined" ? document.querySelector("#temples") : null;
/** @type {HTMLSelectElement | null} */
const filterElement = typeof document !== "undefined" ? document.querySelector("#filtered") : null;

if (templesElement && filterElement) {
    const container = templesElement;
    const select = filterElement;
    /** @type {Temple[]} */
    let templeList = [];

    select.addEventListener("change", () => {
        displayTemples(container, filterTemples(templeList, select.value));
    });

    getTemples()
        .then((temples) => {
            templeList = temples;
            displayTemples(container, filterTemples(templeList, select.value || "all"));
        })
        .catch((error) => {
            console.error(error);
            const message = container.ownerDocument.createElement("p");
            message.setAttribute("role", "alert");
            message.textContent =
                "Sorry, the temple list could not be loaded. Please try again later.";
            container.replaceChildren(message);
        });
}

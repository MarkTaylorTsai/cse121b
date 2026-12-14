// @ts-check
/* W04: Objects - biography page */

/**
 * @typedef {object} PlaceLived
 * @property {string} place
 * @property {string} length
 */

export const myProfile = {
    name: "Mark Tsai",
    photo: "images/59379.jpg",
    favoriteFoods: ["Hot Pot", "Steak"],
    hobbies: ["Coding", "Watching movies", "Learning English"],
    /** @type {PlaceLived[]} */
    placesLived: [
        { place: "New Taipei City", length: "20 years" },
        { place: "Yunlin County", length: "3 months" },
        { place: "Australia", length: "10 months" },
    ],
};

/**
 * Renders a profile into the W04 page.
 * @param {Document} doc
 * @param {typeof myProfile} profile
 */
export function renderProfile(doc, profile) {
    const name = doc.querySelector("#name");
    if (name) name.textContent = profile.name;

    /** @type {HTMLImageElement | null} */
    const photo = doc.querySelector("#photo");
    if (photo) {
        photo.src = profile.photo;
        photo.alt = `Profile picture of ${profile.name}`;
    }

    /**
     * @param {string} selector
     * @param {string[]} items
     */
    const fillList = (selector, items) => {
        const list = doc.querySelector(selector);
        if (!list) return;
        list.replaceChildren(
            ...items.map((text) => {
                const li = doc.createElement("li");
                li.textContent = text;
                return li;
            }),
        );
    };
    fillList("#favorite-foods", profile.favoriteFoods);
    fillList("#hobbies", profile.hobbies);

    const places = doc.querySelector("#places-lived");
    if (places) {
        places.replaceChildren(
            ...profile.placesLived.flatMap(({ place, length }) => {
                const dt = doc.createElement("dt");
                dt.textContent = place;
                const dd = doc.createElement("dd");
                dd.textContent = length;
                return [dt, dd];
            }),
        );
    }
}

if (typeof document !== "undefined" && document.querySelector("#places-lived")) {
    renderProfile(document, myProfile);
}

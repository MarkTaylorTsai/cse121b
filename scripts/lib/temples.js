// @ts-check
/** Pure helpers for the W05 temple list. */

/**
 * @typedef {object} Temple
 * @property {string} templeName
 * @property {string} location
 * @property {string} dedicated  e.g. "1893, April, 6"
 * @property {string} imageUrl
 */

export const TEMPLES_URL = "https://byui-cse.github.io/cse121b-ww-course/resources/temples.json";

/**
 * Year a temple was dedicated, or NaN if the text has no four-digit year.
 * @param {string} dedicated
 */
export function dedicationYear(dedicated) {
    const match = /\b(\d{4})\b/.exec(String(dedicated ?? ""));
    return match ? Number(match[1]) : Number.NaN;
}

/**
 * @param {Temple[]} temples
 * @param {string} criteria one of "utah", "notutah", "older", "all"
 * @returns {Temple[]}
 */
export function filterTemples(temples, criteria) {
    switch (criteria) {
        case "utah":
            return temples.filter((t) => t.location.includes("Utah"));
        case "notutah":
            return temples.filter((t) => !t.location.includes("Utah"));
        case "older":
            return temples.filter((t) => dedicationYear(t.dedicated) < 1950);
        default:
            return [...temples];
    }
}

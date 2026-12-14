import { describe, expect, it } from "vitest";
import { dedicationYear, filterTemples } from "../scripts/lib/temples.js";

const temples = [
    {
        templeName: "Salt Lake",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        imageUrl: "a.jpg",
    },
    {
        templeName: "Laie Hawaii",
        location: "Laie, Hawaii, United States",
        dedicated: "1919, November, 27",
        imageUrl: "b.jpg",
    },
    {
        templeName: "Taipei Taiwan",
        location: "Taipei, Taiwan",
        dedicated: "1984, November, 17",
        imageUrl: "c.jpg",
    },
    {
        templeName: "Provo City Center",
        location: "Provo, Utah, United States",
        dedicated: "2016, March, 20",
        imageUrl: "d.jpg",
    },
];

describe("dedicationYear", () => {
    it("reads the four-digit year", () => {
        expect(dedicationYear("1893, April, 6")).toBe(1893);
        expect(dedicationYear("April 6, 1893")).toBe(1893);
        expect(dedicationYear("unknown")).toBeNaN();
    });
});

describe("filterTemples", () => {
    const names = (list) => list.map((t) => t.templeName);

    it("keeps Utah temples", () => {
        expect(names(filterTemples(temples, "utah"))).toEqual(["Salt Lake", "Provo City Center"]);
    });

    it("keeps temples outside Utah", () => {
        expect(names(filterTemples(temples, "notutah"))).toEqual(["Laie Hawaii", "Taipei Taiwan"]);
    });

    it("keeps temples dedicated before 1950", () => {
        expect(names(filterTemples(temples, "older"))).toEqual(["Salt Lake", "Laie Hawaii"]);
    });

    it("returns a copy of every temple for 'all' or an unknown filter", () => {
        const all = filterTemples(temples, "all");
        expect(all).toEqual(temples);
        expect(all).not.toBe(temples);
        expect(filterTemples(temples, "")).toHaveLength(4);
    });
});

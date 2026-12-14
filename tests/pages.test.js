// @vitest-environment jsdom
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = readdirSync(root).filter((f) => f.endsWith(".html"));

/** Loads a page's <body> into the jsdom document. */
function loadBody(page) {
    const html = readFileSync(join(root, page), "utf8");
    const parsed = new DOMParser().parseFromString(html, "text/html");
    document.body.innerHTML = parsed.body.innerHTML;
}

describe("every page", () => {
    it.each(pages)("%s only references files that exist", (page) => {
        const html = readFileSync(join(root, page), "utf8");
        const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)]
            .map(([, ref]) => ref)
            .filter((ref) => !/^(?:[a-z]+:|\/\/|#)/i.test(ref));
        const missing = refs.filter((ref) => !existsSync(join(root, ref.split(/[?#]/)[0])));
        expect(missing).toEqual([]);
    });
});

describe("shared menu", () => {
    beforeEach(() => {
        vi.resetModules();
        loadBody("index.html");
    });

    it("fills in the year and toggles the menu", async () => {
        await import("../scripts/main.js");
        expect(document.querySelector("#year").textContent).toBe(String(new Date().getFullYear()));
        const button = document.querySelector("#toggleMenu");
        button.click();
        expect(document.querySelector("#menu").classList.contains("open")).toBe(true);
        expect(button.getAttribute("aria-expanded")).toBe("true");
        button.click();
        expect(button.getAttribute("aria-expanded")).toBe("false");
    });
});

describe("W02 profile page", () => {
    beforeEach(() => {
        vi.resetModules();
        loadBody("index.html");
    });

    it("shows the name and each step of the food array", async () => {
        await import("../scripts/w02-task.js");
        expect(document.querySelector("#name").textContent).toBe("Mark Tsai");
        const lines = [...document.querySelectorAll("#food p")].map((p) => p.textContent);
        expect(lines).toEqual([
            "Hot pot, Steak, Sashimi",
            "Hot pot, Steak, Sashimi, Curry",
            "Steak, Sashimi, Curry",
            "Steak, Sashimi",
        ]);
    });
});

describe("W03 calculator page", () => {
    beforeEach(async () => {
        vi.resetModules();
        loadBody("w03-task.html");
        await import("../scripts/w03-task.js");
    });

    const setValue = (id, value) => {
        document.querySelector(id).value = value;
    };

    it("runs each arithmetic button", () => {
        setValue("#add1", "2");
        setValue("#add2", "3");
        document.querySelector("#addNumbers").click();
        expect(document.querySelector("#sum").value).toBe("5");

        setValue("#dividend", "1");
        setValue("#divisor", "0");
        document.querySelector("#divideNumbers").click();
        expect(document.querySelector("#quotient").value).toBe("Enter valid numbers");
    });

    it("applies the member discount", () => {
        setValue("#subtotal", "50");
        document.querySelector("#member").checked = true;
        document.querySelector("#getTotal").click();
        expect(document.querySelector("#total").textContent).toBe("$40.00");
    });

    it("prints the array method results", () => {
        expect(document.querySelector("#odds").textContent).toBe("1, 3, 5, 7, 9, 11, 13");
        expect(document.querySelector("#sumOfArray").textContent).toBe("91");
        expect(document.querySelector("#sumOfMultiplied").textContent).toBe("182");
    });
});

describe("W04 biography page", () => {
    beforeEach(() => {
        vi.resetModules();
        loadBody("w04-task.html");
    });

    it("renders lists and places lived from the profile object", async () => {
        const { myProfile } = await import("../scripts/w04-task.js");
        expect(document.querySelector("#name").textContent).toBe(myProfile.name);
        expect(document.querySelectorAll("#hobbies li")).toHaveLength(myProfile.hobbies.length);
        const terms = [...document.querySelectorAll("#places-lived dt")].map(
            (dt) => dt.textContent,
        );
        expect(terms).toEqual(myProfile.placesLived.map((p) => p.place));
    });
});

describe("W05 temples page", () => {
    const temples = [
        {
            templeName: "Salt Lake",
            location: "Salt Lake City, Utah",
            dedicated: "1893, April, 6",
            imageUrl: "a.jpg",
        },
        {
            templeName: "Taipei Taiwan",
            location: "Taipei, Taiwan",
            dedicated: "1984, November, 17",
            imageUrl: "b.jpg",
        },
    ];

    beforeEach(() => {
        vi.resetModules();
        loadBody("w05-task.html");
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("loads temples and filters them when the select changes", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => ({ ok: true, json: async () => temples })),
        );
        await import("../scripts/w05-task.js");
        await vi.waitFor(() =>
            expect(document.querySelectorAll("#temples article")).toHaveLength(2),
        );

        const select = document.querySelector("#filtered");
        select.value = "utah";
        select.dispatchEvent(new Event("change"));
        const names = [...document.querySelectorAll("#temples h3")].map((h) => h.textContent);
        expect(names).toEqual(["Salt Lake"]);
    });

    it("shows a message when the request fails", async () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => ({ ok: false, status: 503 })),
        );
        await import("../scripts/w05-task.js");
        await vi.waitFor(() =>
            expect(document.querySelector("#temples [role=alert]")).not.toBeNull(),
        );
    });
});

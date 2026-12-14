import { describe, expect, it, vi } from "vitest";

describe("W01 total()", () => {
    it("sums any number of arguments, including numeric strings", async () => {
        const log = vi.spyOn(console, "log").mockImplementation(() => {});
        const { total } = await import("../scripts/w01-task.js");
        expect(total(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)).toBe(55);
        expect(total("4", 1)).toBe(5);
        expect(total()).toBe(0);
        expect(log).toHaveBeenCalledWith("The total is 55");
        log.mockRestore();
    });
});

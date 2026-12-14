import { describe, expect, it } from "vitest";
import {
    add,
    subtract,
    multiply,
    divide,
    totalDue,
    formatCurrency,
    odds,
    evens,
    sum,
    timesTwo,
    parseNumber,
} from "../scripts/lib/calculator.js";

describe("arithmetic", () => {
    it("adds, subtracts and multiplies", () => {
        expect(add(2, 3)).toBe(5);
        expect(subtract(2, 3)).toBe(-1);
        expect(multiply(4, 2.5)).toBe(10);
    });

    it("divides and refuses to divide by zero", () => {
        expect(divide(9, 3)).toBe(3);
        expect(divide(1, 0)).toBeNaN();
    });
});

describe("totalDue", () => {
    it("applies the 20% member discount", () => {
        expect(totalDue(100, true)).toBe(80);
        expect(totalDue(100, false)).toBe(100);
    });

    it("rounds to cents", () => {
        expect(totalDue(10.555, false)).toBe(10.56);
        expect(totalDue(19.99, true)).toBe(15.99);
    });

    it("rejects missing or negative subtotals", () => {
        expect(totalDue(Number.NaN, true)).toBeNaN();
        expect(totalDue(-5, false)).toBeNaN();
    });
});

describe("formatCurrency", () => {
    it("formats dollars and shows a placeholder for invalid amounts", () => {
        expect(formatCurrency(8)).toBe("$8.00");
        expect(formatCurrency(Number.NaN)).toBe("$ --.--");
    });
});

describe("array helpers", () => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

    it("splits odds and evens", () => {
        expect(odds(numbers)).toEqual([1, 3, 5, 7, 9, 11, 13]);
        expect(evens(numbers)).toEqual([2, 4, 6, 8, 10, 12]);
        expect(odds([-3, -2])).toEqual([-3]);
    });

    it("sums and doubles", () => {
        expect(sum(numbers)).toBe(91);
        expect(sum([])).toBe(0);
        expect(timesTwo([1, 2])).toEqual([2, 4]);
        expect(sum(timesTwo(numbers))).toBe(182);
    });
});

describe("parseNumber", () => {
    it("treats blank input as not a number", () => {
        expect(parseNumber("  ")).toBeNaN();
        expect(parseNumber(" 4.5 ")).toBe(4.5);
        expect(parseNumber("abc")).toBeNaN();
    });
});

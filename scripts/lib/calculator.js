// @ts-check
/** Pure helpers for the W03 functions, decisions and array-method tasks. */

/**
 * @param {number} a
 * @param {number} b
 */
export function add(a, b) {
    return a + b;
}

/**
 * @param {number} a
 * @param {number} b
 */
export const subtract = function (a, b) {
    return a - b;
};

/**
 * @param {number} a
 * @param {number} b
 */
export const multiply = (a, b) => a * b;

/**
 * Divides two numbers. Returns `NaN` instead of `Infinity` when the divisor is 0
 * so the page can show a clear message.
 * @param {number} dividend
 * @param {number} divisor
 */
export const divide = (dividend, divisor) => (divisor === 0 ? Number.NaN : dividend / divisor);

/** Club members get this share off the subtotal. */
export const MEMBER_DISCOUNT = 0.2;

/**
 * Total due after the optional member discount, rounded to cents.
 * @param {number} subtotal
 * @param {boolean} isMember
 */
export function totalDue(subtotal, isMember) {
    if (!Number.isFinite(subtotal) || subtotal < 0) return Number.NaN;
    const total = isMember ? subtotal * (1 - MEMBER_DISCOUNT) : subtotal;
    return Math.round(total * 100) / 100;
}

/**
 * @param {number} amount
 * @returns {string} e.g. "$12.50", or "$ --.--" when the amount is not a number
 */
export function formatCurrency(amount) {
    return Number.isFinite(amount) ? `$${amount.toFixed(2)}` : "$ --.--";
}

/** @param {number[]} numbers */
export const odds = (numbers) => numbers.filter((n) => Math.abs(n % 2) === 1);

/** @param {number[]} numbers */
export const evens = (numbers) => numbers.filter((n) => n % 2 === 0);

/** @param {number[]} numbers */
export const sum = (numbers) => numbers.reduce((total, n) => total + n, 0);

/** @param {number[]} numbers */
export const timesTwo = (numbers) => numbers.map((n) => n * 2);

/**
 * Reads a number from a text field value; empty or invalid input becomes NaN.
 * @param {string} value
 */
export function parseNumber(value) {
    const trimmed = value.trim();
    return trimmed === "" ? Number.NaN : Number(trimmed);
}

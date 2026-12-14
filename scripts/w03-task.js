// @ts-check
/* W03: Functions, decision structures and array methods */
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
} from "./lib/calculator.js";

/**
 * @param {string} selector
 * @returns {HTMLInputElement}
 */
const input = (selector) => /** @type {HTMLInputElement} */ (document.querySelector(selector));

/**
 * @param {string} selector
 * @returns {HTMLElement}
 */
const element = (selector) => /** @type {HTMLElement} */ (document.querySelector(selector));

/**
 * Wires a button to read two fields, apply `operation` and write the result.
 * @param {string} button
 * @param {string} first
 * @param {string} second
 * @param {string} output
 * @param {(a: number, b: number) => number} operation
 */
function wire(button, first, second, output, operation) {
    element(button).addEventListener("click", () => {
        const a = parseNumber(input(first).value);
        const b = parseNumber(input(second).value);
        const result = operation(a, b);
        input(output).value = Number.isFinite(result) ? String(result) : "Enter valid numbers";
    });
}

/* Function declaration, expression, arrow function and "open" use */
wire("#addNumbers", "#add1", "#add2", "#sum", add);
wire("#subtractNumbers", "#subtract1", "#subtract2", "#difference", subtract);
wire("#multiplyNumbers", "#factor1", "#factor2", "#product", multiply);
wire("#divideNumbers", "#dividend", "#divisor", "#quotient", divide);

/* Decision structure: member discount */
element("#getTotal").addEventListener("click", () => {
    const subtotal = parseNumber(input("#subtotal").value);
    const isMember = input("#member").checked;
    element("#total").textContent = formatCurrency(totalDue(subtotal, isMember));
});

/* Array methods */
const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
const doubled = timesTwo(numbersArray);

element("#array").textContent = numbersArray.join(", ");
element("#odds").textContent = odds(numbersArray).join(", ");
element("#evens").textContent = evens(numbersArray).join(", ");
element("#sumOfArray").textContent = String(sum(numbersArray));
element("#multiplied").textContent = doubled.join(", ");
element("#sumOfMultiplied").textContent = String(sum(doubled));

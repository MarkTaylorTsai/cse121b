// @ts-check
/* W01: Programming Task - fix the three errors (output goes to the console) */

// 🔍 Part 1: a value that changes must be declared with `let`, not `const`
let userName = "Moroni";
console.log(`Username: ${userName}`);
userName = "Moronihah";
console.log(`Username: ${userName}`);

// 🔍 Part 2: the Date object needs `new`
const currentDateAndTime = new Date();
console.log(`It is now ${currentDateAndTime}`);

// 🔍 Part 3: `total` accepts any number of arguments and returns their sum

/**
 * @param {...(number|string)} theNumbers
 * @returns {number}
 */
export function total(...theNumbers) {
    let sum = 0;
    for (const aNumber of theNumbers) {
        sum += Number(aNumber); // Number() converts numeric strings such as "4"
    }
    return sum;
}

const theTotal = total(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
console.log(`The total is ${theTotal}`);

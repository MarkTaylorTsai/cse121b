// @ts-check
/* W02: Profile home page */

const fullName = "Mark Tsai";
const profilePicture = "images/59379.jpg";
const favoriteFood = ["Hot pot", "Steak", "Sashimi"];

/** @type {HTMLElement | null} */
const nameElement = document.querySelector("#name");
/** @type {HTMLImageElement | null} */
const imageElement = document.querySelector("picture img");
/** @type {HTMLElement | null} */
const foodElement = document.querySelector("#food");

if (nameElement) {
    const strong = document.createElement("strong");
    strong.textContent = fullName;
    nameElement.replaceChildren(strong);
}

if (imageElement) {
    imageElement.src = profilePicture;
    imageElement.alt = `Profile picture of ${fullName}`;
}

/** @param {string[]} foods */
function addFoodLine(foods) {
    if (!foodElement) return;
    const line = document.createElement("p");
    line.textContent = foods.join(", ");
    foodElement.append(line);
}

// Show the array as it changes: original, after push, after shift, after pop
addFoodLine(favoriteFood);
favoriteFood.push("Curry");
addFoodLine(favoriteFood);
favoriteFood.shift();
addFoodLine(favoriteFood);
favoriteFood.pop();
addFoodLine(favoriteFood);

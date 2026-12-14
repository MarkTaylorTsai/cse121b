// @ts-check
/** Shared page behaviour: copyright year and the small-screen menu toggle. */

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const menu = document.querySelector("#menu");
const toggle = document.querySelector("#toggleMenu");
toggle?.addEventListener("click", () => {
    const open = menu?.classList.toggle("open") ?? false;
    toggle.setAttribute("aria-expanded", String(open));
});

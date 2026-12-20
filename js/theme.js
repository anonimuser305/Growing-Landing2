    //js/theme.js
import { THEME_KEY } from "./storage.js";

let initialized = false;

export function initTheme() {
    if (initialized) return;
    initialized = true;

    const themeBtn = document.querySelector("#theme-toggle") || document.querySelector(".theme-toggle");

    function applyTheme(dark) {
        document.body.classList.toggle("dark-theme", dark);
        if (themeBtn) {
            themeBtn.textContent = dark ? "☀" : "☾";
            themeBtn.setAttribute("aria-pressed", String(dark));
        }
    }

    applyTheme(localStorage.getItem(THEME_KEY) === "dark");

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const dark = !document.body.classList.contains("dark-theme");
            applyTheme(dark);
            localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
        });
    }
}

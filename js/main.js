import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";
import { incrementSessionVisits } from "./storage.js";

function initSessionBadge() {
    const visits = incrementSessionVisits();
    const footerInner = document.querySelector(".footer-inner");
    if (footerInner && !document.querySelector("#session-visits")) {
        const badge = document.createElement("span");
        badge.id = "session-visits";
        badge.textContent = `Визитов в сессии: ${visits}`;
        footerInner.insertBefore(badge, footerInner.lastElementChild);
    }
}

async function init() {
    initTheme();
    initFAQ();
    initForm();
    initSessionBadge();
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
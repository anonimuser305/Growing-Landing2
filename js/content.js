import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

let loading = false;
let bound = false;

function showState(state, message = "") {
    const statusEl = document.querySelector("#content-status");
    const retryBtn = document.querySelector("#retry");
    const projectsList = document.querySelector("#projects-list");
    const servicesList = document.querySelector("#services-list");

    if (!statusEl || !retryBtn) return;

    statusEl.hidden = false;
    retryBtn.hidden = true;

    if (state === "loading") {
        statusEl.textContent = "Загрузка данных...";
    } else if (state === "error") {
        statusEl.textContent = `Ошибка загрузки: ${message || "неизвестная ошибка"}`;
        retryBtn.hidden = false;
        if (projectsList) projectsList.replaceChildren();
        if (servicesList) servicesList.replaceChildren();
    } else if (state === "empty") {
        statusEl.textContent = "Данные отсутствуют.";
    } else {
        statusEl.hidden = true;
        statusEl.textContent = "";
    }
}

async function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

export async function reload() {
    const retryBtn = document.querySelector("#retry");
    if (!bound && retryBtn) {
        bound = true;
        retryBtn.addEventListener("click", reload);
    }

    if (loading) return;
    loading = true;
    if (retryBtn) retryBtn.disabled = true;

    try {
        showState("loading");
        const [projects, services, reviews] = await loadContent();
        setProjects(projects);
        setServices(services);
        setReviews(reviews);

        const isEmpty =
            (!Array.isArray(projects) || projects.length === 0) &&
            (!Array.isArray(services) || services.length === 0) &&
            (!Array.isArray(reviews) || reviews.length === 0);

        showState(isEmpty ? "empty" : "success");
    } catch (err) {
        showState("error", err.message);
    } finally {
        loading = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}
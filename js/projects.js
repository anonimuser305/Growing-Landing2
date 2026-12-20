import { FAV_KEY, FILTERS_KEY, SEARCH_KEY, readJSON, writeJSON } from "./storage.js";

let projects = [];
let favorites = [];
let onlyFavorites = false;
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let limit = 4;
let controlsInitialized = false;

const categoryNames = {
    landing: "Лендинг",
    shop: "Магазин",
    app: "Приложение"
};

function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

function saveState() {
    const techEl = document.querySelector("#tech");
    const sortEl = document.querySelector("#sort");
    const searchEl = document.querySelector("#project-search");

    writeJSON(FILTERS_KEY, {
        category,
        technology: techEl ? techEl.value : technology,
        sortBy: sortEl ? sortEl.value : sortBy
    });

    if (searchEl) {
        localStorage.setItem(SEARCH_KEY, searchEl.value);
    }
}

function restoreState() {
    const saved = readJSON(FILTERS_KEY, {});
    category = saved.category ?? "all";
    technology = saved.technology ?? "all";
    sortBy = saved.sortBy ?? "default";
    query = localStorage.getItem(SEARCH_KEY) ?? "";

    const techEl = document.querySelector("#tech");
    const sortEl = document.querySelector("#sort");
    const searchEl = document.querySelector("#project-search");

    document.querySelectorAll("#project-filters .filter-button[data-category]").forEach(btn => {
        btn.classList.toggle("is-selected", btn.dataset.category === category);
    });
    if (techEl && [...techEl.options].some(o => o.value === technology)) techEl.value = technology;
    if (sortEl && [...sortEl.options].some(o => o.value === sortBy)) sortEl.value = sortBy;
    if (searchEl) searchEl.value = query;
}

function ensureControls() {
    if (controlsInitialized) return;
    controlsInitialized = true;

    const portfolioControls = document.querySelector(".portfolio-controls");
    const projectsList = document.querySelector("#projects-list");

    if (portfolioControls && !document.querySelector("#tech")) {
        const extraControls = document.createElement("div");
        extraControls.className = "portfolio-extra-controls";
        extraControls.style.cssText = "display:flex;flex-wrap:wrap;gap:15px;margin-top:15px;";

        const techLabel = document.createElement("label");
        techLabel.textContent = "Технология: ";
        const techSelect = document.createElement("select");
        techSelect.id = "tech";
        [
            ["all", "Все технологии"],
            ["HTML", "HTML"],
            ["CSS", "CSS"],
            ["JavaScript", "JavaScript"],
            ["React", "React"]
        ].forEach(([val, label]) => {
            const opt = document.createElement("option");
            opt.value = val;
            opt.textContent = label;
            techSelect.appendChild(opt);
        });
        techLabel.appendChild(techSelect);

        const sortLabel = document.createElement("label");
        sortLabel.textContent = "Сортировка: ";
        const sortSelect = document.createElement("select");
        sortSelect.id = "sort";
        [
            ["default", "По умолчанию"],
            ["az", "Название A–Z"],
            ["za", "Название Z–A"],
            ["rating", "По рейтингу"],
            ["year", "Сначала новые"]
        ].forEach(([val, label]) => {
            const opt = document.createElement("option");
            opt.value = val;
            opt.textContent = label;
            sortSelect.appendChild(opt);
        });
        sortLabel.appendChild(sortSelect);

        extraControls.append(techLabel, sortLabel);
        portfolioControls.appendChild(extraControls);
    }

    const filtersWrap = document.querySelector("#project-filters");
    if (filtersWrap && !document.querySelector("#favorites-filter-btn")) {
        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.id = "favorites-filter-btn";
        favBtn.className = "filter-button";
        favBtn.setAttribute("aria-pressed", "false");

        const favCountEl = document.createElement("span");
        favCountEl.id = "favorites-count";
        favCountEl.textContent = String(favorites.length);

        favBtn.append("Избранное (", favCountEl, ")");
        filtersWrap.appendChild(favBtn);

        favBtn.addEventListener("click", () => {
            onlyFavorites = !onlyFavorites;
            limit = 4;
            syncFavUI();
            renderProjects();
        });
    }

    if (projectsList && !document.querySelector("#projects-empty")) {
        const emptyEl = document.createElement("p");
        emptyEl.id = "projects-empty";
        emptyEl.className = "empty-state";
        emptyEl.textContent = "Проекты по заданным условиям не найдены.";
        emptyEl.hidden = true;
        projectsList.after(emptyEl);
    }

    if (projectsList && !document.querySelector("#show-more")) {
        const moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.id = "show-more";
        moreBtn.className = "button button-outline";
        moreBtn.textContent = "Показать ещё";
        moreBtn.style.marginTop = "20px";
        (document.querySelector("#projects-empty") || projectsList).after(moreBtn);

        moreBtn.addEventListener("click", () => {
            limit += 4;
            renderProjects();
        });
    }

    document.querySelectorAll("#project-filters .filter-button[data-category]").forEach(btn => {
        btn.addEventListener("click", () => {
            category = btn.dataset.category;
            onlyFavorites = false;
            limit = 4;
            document.querySelectorAll("#project-filters .filter-button[data-category]").forEach(b => {
                b.classList.toggle("is-selected", b === btn);
            });
            syncFavUI();
            saveState();
            renderProjects();
        });
    });

    document.querySelector("#tech")?.addEventListener("change", e => {
        technology = e.target.value;
        limit = 4;
        saveState();
        renderProjects();
    });

    document.querySelector("#sort")?.addEventListener("change", e => {
        sortBy = e.target.value;
        limit = 4;
        saveState();
        renderProjects();
    });

    const searchInput = document.querySelector("#project-search");
    const clearSearchBtn = document.querySelector("#clear-search");
    const debouncedUpdate = debounce(() => {
        saveState();
        renderProjects();
    }, 300);

    searchInput?.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;
        localStorage.setItem(SEARCH_KEY, query);
        if (query.trim() === "") {
            renderProjects();
        } else {
            debouncedUpdate();
        }
    });

    clearSearchBtn?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        query = "";
        limit = 4;
        localStorage.removeItem(SEARCH_KEY);
        renderProjects();
    });

    projectsList?.addEventListener("click", e => {
        const btn = e.target.closest(".favorite-btn");
        if (!btn) return;
        e.preventDefault();
        const id = Number(btn.dataset.projectId);
        if (Number.isNaN(id)) return;
        favorites = favorites.includes(id)
            ? favorites.filter(x => x !== id)
            : [...favorites, id];
        writeJSON(FAV_KEY, favorites);
        syncFavUI();
        renderProjects();
    });

    restoreState();
}

function syncFavUI() {
    const favCountEl = document.querySelector("#favorites-count");
    const favBtn = document.querySelector("#favorites-filter-btn");
    if (favCountEl) favCountEl.textContent = String(favorites.length);
    if (favBtn) {
        favBtn.classList.toggle("is-selected", onlyFavorites);
        favBtn.setAttribute("aria-pressed", String(onlyFavorites));
    }
}

function getFilteredProjects() {
    let list = projects.slice();

    const q = query.trim().toLowerCase();
    if (q !== "") {
        list = list.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.technologies.some(t => t.toLowerCase().includes(q))
        );
    }

    if (category !== "all") {
        list = list.filter(p => p.category === category);
    }

    if (technology !== "all") {
        list = list.filter(p => p.technologies.includes(technology));
    }

    if (onlyFavorites) {
        list = list.filter(p => favorites.includes(p.id));
    }

    switch (sortBy) {
        case "az":
            list.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "za":
            list.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating":
            list.sort((a, b) => b.rating - a.rating);
            break;
        case "year":
            list.sort((a, b) => b.year - a.year);
            break;
    }

    return list;
}

function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = `project-card ${project.id % 2 === 0 ? "project-mint" : "project-lilac"}`;

    const art = document.createElement("div");
    art.className = "project-art";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.style.cssText = "width:100%;height:100%;object-fit:cover;";
    img.addEventListener("error", () => { img.hidden = true; });

    const number = document.createElement("span");
    number.className = "art-big";
    number.textContent = String(project.id).padStart(2, "0");

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "favorite-btn";
    favBtn.setAttribute("aria-label", "Избранное");
    favBtn.dataset.projectId = String(project.id);
    const active = favorites.includes(project.id);
    favBtn.textContent = active ? "♥" : "♡";
    favBtn.setAttribute("aria-pressed", String(active));

    art.append(img, number);

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const catEl = document.createElement("p");
    catEl.textContent = categoryNames[project.category] ?? project.category;

    const techEl = document.createElement("p");
    techEl.textContent = "Технологии: " + project.technologies.join(" / ");

    const ratingEl = document.createElement("p");
    ratingEl.textContent = `Рейтинг: ${project.rating}/5`;

    const yearEl = document.createElement("p");
    yearEl.textContent = `Год: ${project.year}`;

    info.append(title, description, catEl, techEl, ratingEl, yearEl);

    const arrow = document.createElement("span");
    arrow.textContent = "↗";

    meta.append(info, arrow);
    article.append(favBtn, art, meta);
    return article;
}

export function renderProjects() {
    ensureControls();

    const listEl = document.querySelector("#projects-list");
    const countEl = document.querySelector("#projects-count");
    const emptyEl = document.querySelector("#projects-empty");
    const moreBtn = document.querySelector("#show-more");
    if (!listEl) return;

    const filtered = getFilteredProjects();
    const visible = filtered.slice(0, limit);

    listEl.replaceChildren(...visible.map(createProjectCard));

    if (countEl) {
        const displayed = Math.min(filtered.length, limit);
        countEl.textContent = `Найдено: ${filtered.length} из ${projects.length} | Показано: ${displayed}`;
    }
    if (emptyEl) {
        emptyEl.hidden = filtered.length !== 0;
    }
    if (moreBtn) {
        moreBtn.hidden = limit >= filtered.length;
    }
}

export function setProjects(items) {
    const parsedFavs = readJSON(FAV_KEY, []);
    favorites = Array.isArray(parsedFavs) ? parsedFavs : [];
    projects = Array.isArray(items) ? items.slice() : [];
    ensureControls();
    syncFavUI();
    renderProjects();
}
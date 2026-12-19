document.addEventListener("DOMContentLoaded", () => {
    console.log("Лб №14 (init)");

    // -------------------------------------------------
    // 01. JSON проверка массива projects
    // -------------------------------------------------
    if (typeof projects !== "undefined") {
        const jsonProjects = JSON.stringify(projects);
        const restoredProjects = JSON.parse(jsonProjects);
        console.log("JSON projects:", typeof jsonProjects, restoredProjects.length);
    }

    // -------------------------------------------------
    // 03. Тема (localStorage + dark-theme)
    // -------------------------------------------------
    const themeBtn = document.querySelector("#theme-toggle") || document.querySelector(".theme-toggle");
    function applyTheme(dark) {
        document.body.classList.toggle("dark-theme", dark);
        if (themeBtn) {
            themeBtn.textContent = dark ? "☀" : "☾";
            themeBtn.setAttribute("aria-pressed", String(dark));
        }
    }
    if (themeBtn) {
        applyTheme(localStorage.getItem("theme") === "dark");
        themeBtn.addEventListener("click", () => {
            const dark = !document.body.classList.contains("dark-theme");
            applyTheme(dark);
            localStorage.setItem("theme", dark ? "dark" : "light");
        });
    }

    // -------------------------------------------------
    // 06. SessionStorage счётчик визитов
    // -------------------------------------------------
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    const footerInner = document.querySelector(".footer-inner");
    if (footerInner && !document.querySelector("#session-visits")) {
        const badge = document.createElement("span");
        badge.id = "session-visits";
        badge.textContent = `Визитов в сессии: ${visits}`;
        footerInner.insertBefore(badge, footerInner.lastElementChild);
    }

    // -------------------------------------------------
    // 07–08. Избранное (только ID) + делегирование
    // -------------------------------------------------
    const FAV_KEY = "favorites";
    let favorites = [];
    try {
        const parsed = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
        favorites = Array.isArray(parsed) ? parsed : [];
    } catch {
        favorites = [];
    }
    let onlyFavorites = false;

    const filtersWrap = document.querySelector("#project-filters");
    let favBtn = document.querySelector("#favorites-filter-btn");
    let favCountEl = document.querySelector("#favorites-count");

    function syncFavUI() {
        if (favCountEl) favCountEl.textContent = String(favorites.length);
        if (favBtn) {
            favBtn.classList.toggle("is-selected", onlyFavorites);
            favBtn.setAttribute("aria-pressed", String(onlyFavorites));
        }
    }

    if (filtersWrap && !favBtn) {
        favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.id = "favorites-filter-btn";
        favBtn.className = "filter-button";
        favBtn.setAttribute("aria-pressed", "false");

        favCountEl = document.createElement("span");
        favCountEl.id = "favorites-count";
        favCountEl.textContent = String(favorites.length);

        favBtn.append("Избранное (", favCountEl, ")");
        filtersWrap.appendChild(favBtn);

        favBtn.addEventListener("click", () => {
            onlyFavorites = !onlyFavorites;
            if (typeof limit !== "undefined") limit = 4;
            syncFavUI();
            runUpdate();
        });
    }

    function toggleFavorite(id) {
        if (favorites.includes(id)) {
            favorites = favorites.filter(x => x !== id);
        } else {
            favorites.push(id);
        }
        localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
        syncFavUI();
        runUpdate();
    }

    const projectsListEl = document.querySelector("#projects-list");
    function decorateCardsWithHearts() {
        if (!projectsListEl) return;
        const cards = projectsListEl.querySelectorAll(".project-card");
        cards.forEach((card, idx) => {
            const title = card.querySelector("h3")?.textContent?.trim();
            const proj = typeof projects !== "undefined" ? projects.find(p => p.title === title) : null;
            const id = proj ? proj.id : idx + 1;

            card.style.position = "relative";
            let btn = card.querySelector(".favorite-btn");
            if (!btn) {
                btn = document.createElement("button");
                btn.type = "button";
                btn.className = "favorite-btn";
                btn.setAttribute("aria-label", "Избранное");
                btn.dataset.projectId = String(id);
                card.appendChild(btn);
            } else {
                btn.dataset.projectId = String(id);
            }
            const active = favorites.includes(id);
            btn.textContent = active ? "♥" : "♡";
            btn.setAttribute("aria-pressed", String(active));
        });
    }

    if (projectsListEl) {
        projectsListEl.addEventListener("click", e => {
            const btn = e.target.closest(".favorite-btn");
            if (!btn) return;
            e.preventDefault();
            e.stopPropagation();
            const id = Number(btn.dataset.projectId);
            if (!Number.isNaN(id)) toggleFavorite(id);
        });
    }

    // -------------------------------------------------
    // 04 + 11. Фильтры, сортировка, поиск (с сохранением) и Debounce
    // -------------------------------------------------
    const FILTERS_KEY = "filters";
    const SEARCH_KEY = "project_search_query";

    function debounce(fn, delay = 300) {
        let t;
        return (...args) => {
            clearTimeout(t);
            t = setTimeout(() => fn(...args), delay);
        };
    }

    function getStateFromStorage() {
        let saved = {};
        try {
            saved = JSON.parse(localStorage.getItem(FILTERS_KEY) ?? "{}");
        } catch {
            saved = {};
        }
        const searchSaved = localStorage.getItem(SEARCH_KEY) ?? "";
        return {
            category: saved.category ?? "all",
            technology: saved.technology ?? "all",
            sortBy: saved.sortBy ?? "default",
            query: searchSaved
        };
    }

    function saveStateToStorage() {
        const techEl = document.querySelector("#tech");
        const sortEl = document.querySelector("#sort");
        const searchEl = document.querySelector("#project-search");
        const activeCatBtn = document.querySelector("#project-filters .filter-button[data-category].is-selected");

        const catVal = activeCatBtn?.dataset.category ?? (typeof category !== "undefined" ? category : "all");
        const techVal = techEl ? techEl.value : (typeof technology !== "undefined" ? technology : "all");
        const sortVal = sortEl ? sortEl.value : (typeof sortBy !== "undefined" ? sortBy : "default");

        localStorage.setItem(FILTERS_KEY, JSON.stringify({
            category: catVal,
            technology: techVal,
            sortBy: sortVal
        }));
        if (searchEl) {
            localStorage.setItem(SEARCH_KEY, searchEl.value);
        }
    }

    function runUpdate() {
        if (typeof projects === "undefined") return;
        const state = getStateFromStorage();
        const searchEl = document.querySelector("#project-search");
        const techEl = document.querySelector("#tech");
        const sortEl = document.querySelector("#sort");

        const q = (searchEl ? searchEl.value : state.query).trim().toLowerCase();
        const cat = typeof category !== "undefined" ? category : state.category;
        const tech = techEl ? techEl.value : state.technology;
        const sort = sortEl ? sortEl.value : state.sortBy;
        const lim = typeof limit !== "undefined" ? limit : 4;

        let list = projects.slice();
        if (q !== "" && typeof searchProjects === "function") {
            list = searchProjects(list, q);
        }
        if (typeof filterProjects === "function") {
            list = filterProjects(list, cat);
        }
        if (typeof filterByTechnology === "function") {
            list = filterByTechnology(list, tech);
        }
        if (onlyFavorites) {
            list = list.filter(p => favorites.includes(p.id));
        }
        if (typeof sortProjects === "function") {
            list = sortProjects(list, sort);
        }

        if (typeof renderProjects === "function") {
            renderProjects(list, lim);
        }
        if (typeof updateCounter === "function") {
            updateCounter(list.length);
        }
        if (typeof updateEmptyState === "function") {
            updateEmptyState(list);
        }
        decorateCardsWithHearts();
    }

    // Восстанавливаем UI фильтров и поиска после F5
    const initialState = getStateFromStorage();
    const techSelectEl = document.querySelector("#tech");
    const sortSelectEl = document.querySelector("#sort");
    const searchInputEl = document.querySelector("#project-search");
    const clearSearchBtn = document.querySelector("#clear-search");

    if (typeof category !== "undefined") category = initialState.category;
    if (typeof technology !== "undefined") technology = initialState.technology;
    if (typeof sortBy !== "undefined") sortBy = initialState.sortBy;
    if (typeof query !== "undefined") query = initialState.query;

    document.querySelectorAll("#project-filters .filter-button[data-category]").forEach(btn => {
        btn.classList.toggle("is-selected", btn.dataset.category === initialState.category);
        btn.addEventListener("click", () => {
            const chosen = btn.dataset.category;
            if (typeof category !== "undefined") category = chosen;
            if (typeof limit !== "undefined") limit = 4;
            document.querySelectorAll("#project-filters .filter-button[data-category]").forEach(b => {
                b.classList.toggle("is-selected", b === btn);
            });
            saveStateToStorage();
            runUpdate();
        });
    });

    if (techSelectEl) {
        if ([...techSelectEl.options].some(o => o.value === initialState.technology)) {
            techSelectEl.value = initialState.technology;
        }
        techSelectEl.addEventListener("change", () => {
            if (typeof technology !== "undefined") technology = techSelectEl.value;
            if (typeof limit !== "undefined") limit = 4;
            saveStateToStorage();
            runUpdate();
        });
    }

    if (sortSelectEl) {
        if ([...sortSelectEl.options].some(o => o.value === initialState.sortBy)) {
            sortSelectEl.value = initialState.sortBy;
        }
        sortSelectEl.addEventListener("change", () => {
            if (typeof sortBy !== "undefined") sortBy = sortSelectEl.value;
            if (typeof limit !== "undefined") limit = 4;
            saveStateToStorage();
            runUpdate();
        });
    }

    const debouncedSearch = debounce(() => {
        saveStateToStorage();
        runUpdate();
    }, 300);

    if (searchInputEl) {
        searchInputEl.value = initialState.query;
        searchInputEl.addEventListener("input", e => {
            e.stopImmediatePropagation();
            if (typeof query !== "undefined") query = searchInputEl.value;
            if (typeof limit !== "undefined") limit = 4;
            localStorage.setItem(SEARCH_KEY, searchInputEl.value);
            if (searchInputEl.value.trim() === "") {
                runUpdate();
            } else {
                debouncedSearch();
            }
        }, true);
    }

    if (clearSearchBtn && searchInputEl) {
        clearSearchBtn.addEventListener("click", e => {
            e.stopImmediatePropagation();
            searchInputEl.value = "";
            if (typeof query !== "undefined") query = "";
            if (typeof limit !== "undefined") limit = 4;
            localStorage.removeItem(SEARCH_KEY);
            runUpdate();
        }, true);
    }

    syncFavUI();
    runUpdate();

    // -------------------------------------------------
    // 09–10. Автослайдер отзывов
    // -------------------------------------------------
    const sliderBox = document.querySelector("#reviews") || document.querySelector(".reviews-slider");
    let intervalId = null;
    function startSlider() {
        if (intervalId !== null || typeof nextSlide !== "function") return;
        intervalId = setInterval(nextSlide, 5000);
    }
    function stopSlider() {
        clearInterval(intervalId);
        intervalId = null;
    }
    if (sliderBox) {
        sliderBox.addEventListener("mouseenter", stopSlider);
        sliderBox.addEventListener("mouseleave", startSlider);
    }
    startSlider();

    // -------------------------------------------------
    // 05 + 12–14. Черновик всех полей кроме последнего + async форма
    // -------------------------------------------------
    const DRAFT_KEY = "contact_draft_fields";
    const draftIds = [
        "contact-name",
        "contact-email",
        "contact-phone",
        "contact-service",
        "contact-message"
    ];

    function saveDraft() {
        const obj = {};
        draftIds.forEach(id => {
            const el = document.querySelector(`#${id}`);
            if (el) obj[id] = el.value;
        });
        localStorage.setItem(DRAFT_KEY, JSON.stringify(obj));
        const msgEl = document.querySelector("#contact-message");
        if (msgEl) localStorage.setItem("draft", msgEl.value);
    }

    function restoreDraft() {
        let obj = {};
        try {
            obj = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "{}");
        } catch {
            obj = {};
        }
        draftIds.forEach(id => {
            const el = document.querySelector(`#${id}`);
            if (!el) return;
            if (typeof obj[id] === "string" && obj[id] !== "") {
                el.value = obj[id];
            } else if (id === "contact-message") {
                el.value = localStorage.getItem("draft") ?? "";
            }
        });
        const msgEl = document.querySelector("#contact-message");
        const countEl = document.querySelector("#message-count");
        if (msgEl && countEl) countEl.textContent = String(msgEl.value.length);
    }

    restoreDraft();

    draftIds.forEach(id => {
        const el = document.querySelector(`#${id}`);
        if (!el) return;
        const ev = el.tagName === "SELECT" ? "change" : "input";
        el.addEventListener(ev, () => {
            saveDraft();
            if (id === "contact-message") {
                const countEl = document.querySelector("#message-count");
                if (countEl) countEl.textContent = String(el.value.length);
            }
        });
    });

    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve("Заявка принята!");
                else reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }, 2000);
        });
    }

    const form = document.querySelector("#contact-form");
    if (form) {
        const submitBtn = form.querySelector("#send-btn") || form.querySelector('button[type="submit"]');
        let statusBox = form.querySelector("#form-status");
        if (!statusBox && submitBtn) {
            statusBox = document.createElement("div");
            statusBox.id = "form-status";
            statusBox.setAttribute("role", "status");
            statusBox.hidden = true;

            const spinner = document.createElement("span");
            spinner.className = "spinner";
            spinner.hidden = true;

            const statusText = document.createElement("span");
            statusText.id = "status-text";

            statusBox.append(spinner, statusText);
            submitBtn.before(statusBox);
        }

        const spinner = statusBox?.querySelector(".spinner");
        const statusText = statusBox?.querySelector("#status-text");

        function setState(type, msg = "") {
            if (!statusBox || !spinner || !statusText || !submitBtn) return;
            statusBox.classList.remove("loading", "success", "error");
            statusBox.classList.add(type);
            statusBox.hidden = false;
            spinner.hidden = type !== "loading";
            statusText.textContent = msg;
            submitBtn.disabled = type === "loading";
        }

        let sending = false;
        form.addEventListener("submit", async e => {
            e.preventDefault();
            e.stopImmediatePropagation();
            if (sending) return;

            const checks = [
                typeof validateName === "function" ? validateName() : true,
                typeof validateEmail === "function" ? validateEmail() : true,
                typeof validatePhone === "function" ? validatePhone() : true,
                typeof validateService === "function" ? validateService() : true,
                typeof validateMessage === "function" ? validateMessage() : true,
                typeof validateAgreement === "function" ? validateAgreement() : true
            ];
            if (!checks.every(Boolean)) return;

            sending = true;
            setState("loading", "Отправляем...");

            try {
                const res = await sendForm(Math.random() > 0.3);
                form.reset();
                if (typeof clearValidation === "function") clearValidation();
                const countEl = document.querySelector("#message-count");
                if (countEl) countEl.textContent = "0";
                localStorage.removeItem(DRAFT_KEY);
                localStorage.removeItem("draft");
                setState("success", res);
            } catch (err) {
                setState("error", err.message);
            } finally {
                sending = false;
                if (submitBtn) submitBtn.disabled = false;
            }
        }, true);
    }
});
    //js/storage.js
export const FAV_KEY = "favorites";
export const FILTERS_KEY = "filters";
export const SEARCH_KEY = "project_search_query";
export const DRAFT_KEY = "contact_draft_fields";
export const THEME_KEY = "theme";

export function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function incrementSessionVisits() {
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    return visits;
}

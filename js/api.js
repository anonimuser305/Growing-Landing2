    //js/api.js
export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }
    if (response.status === 204) {
        return null;
    }
    return response.json();
}

export function loadJSON(file) {
    return requestJSON("./data/" + file);
}

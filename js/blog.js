import { requestJSON } from "./api.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";
const STEP = 6;

let posts = [];
let users = [];
let limit = STEP;
let query = "";
let authorId = "all";
let loading = false;
let bound = false;
const commentsCache = new Map();
const commentsPending = new Set();

function showBlogState(state, message = "") {
    const statusEl = document.querySelector("#blog-status");
    const retryBtn = document.querySelector("#blog-retry");
    const listEl = document.querySelector("#blog-list");
    const moreBtn = document.querySelector("#blog-more");

    if (!statusEl || !retryBtn) return;

    statusEl.hidden = false;
    retryBtn.hidden = true;

    if (state === "loading") {
        statusEl.textContent = "Загрузка публикаций...";
        if (moreBtn) moreBtn.hidden = true;
    } else if (state === "error") {
        statusEl.textContent = `Ошибка Blog: ${message || "не удалось загрузить данные"}`;
        retryBtn.hidden = false;
        if (listEl) listEl.replaceChildren();
        if (moreBtn) moreBtn.hidden = true;
    } else if (state === "empty") {
        statusEl.textContent = "Публикации не найдены.";
        if (moreBtn) moreBtn.hidden = true;
    } else {
        statusEl.hidden = true;
        statusEl.textContent = "";
    }
}

function populateAuthors() {
    const select = document.querySelector("#blog-author");
    if (!select) return;

    select.replaceChildren();
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "Все авторы";
    select.appendChild(allOpt);

    users.forEach(user => {
        const opt = document.createElement("option");
        opt.value = String(user.id);
        opt.textContent = user.name;
        select.appendChild(opt);
    });
}

function filterPosts() {
    const q = query.trim().toLowerCase();
    return posts.filter(post =>
        post.title.toLowerCase().includes(q) &&
        (authorId === "all" || post.userId === Number(authorId))
    );
}

async function loadComments(postId) {
    return requestJSON(`${BASE_URL}/posts/${postId}/comments`);
}

function renderCommentsBox(box, comments, errorMessage = "") {
    box.replaceChildren();

    if (errorMessage) {
        const errP = document.createElement("p");
        errP.className = "error";
        errP.textContent = `Не удалось загрузить комментарии: ${errorMessage}`;
        box.appendChild(errP);
        return;
    }

    if (!comments.length) {
        const emptyP = document.createElement("p");
        emptyP.textContent = "Комментариев пока нет.";
        box.appendChild(emptyP);
        return;
    }

    comments.forEach(c => {
        const item = document.createElement("div");
        item.className = "comment-item";
        const name = document.createElement("strong");
        name.textContent = c.name;
        const body = document.createElement("p");
        body.textContent = c.body;
        item.append(name, body);
        box.appendChild(item);
    });
}

function createBlogCard(post) {
    const author = users.find(u => u.id === post.userId);

    const card = document.createElement("article");
    card.className = "blog-card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const name = document.createElement("p");
    name.className = "blog-author";
    name.textContent = author?.name ?? "Неизвестный автор";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "button button-outline blog-comments-btn";
    btn.textContent = "Читать подробнее";
    btn.setAttribute("aria-expanded", "false");

    const commentsBox = document.createElement("div");
    commentsBox.className = "blog-comments";
    commentsBox.hidden = true;

    btn.addEventListener("click", async () => {
        const willOpen = commentsBox.hidden;
        commentsBox.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
        btn.textContent = willOpen ? "Скрыть комментарии" : "Читать подробнее";

        if (!willOpen) return;

        if (commentsCache.has(post.id)) {
            renderCommentsBox(commentsBox, commentsCache.get(post.id));
            return;
        }

        if (commentsPending.has(post.id)) return;
        commentsPending.add(post.id);
        btn.disabled = true;
        commentsBox.textContent = "Загрузка комментариев...";

        try {
            const comments = await loadComments(post.id);
            commentsCache.set(post.id, comments);
            renderCommentsBox(commentsBox, comments);
        } catch (err) {
            renderCommentsBox(commentsBox, [], err.message);
        } finally {
            commentsPending.delete(post.id);
            btn.disabled = false;
        }
    });

    card.append(title, body, name, btn, commentsBox);
    return card;
}

function renderBlog() {
    const listEl = document.querySelector("#blog-list");
    const moreBtn = document.querySelector("#blog-more");
    if (!listEl) return;

    const filtered = filterPosts();
    if (!filtered.length) {
        listEl.replaceChildren();
        showBlogState("empty");
        return;
    }

    showBlogState("success");
    const visible = filtered.slice(0, limit);
    listEl.replaceChildren(...visible.map(createBlogCard));

    if (moreBtn) {
        moreBtn.hidden = limit >= filtered.length;
    }
}

function bindControls() {
    if (bound) return;
    bound = true;

    document.querySelector("#blog-retry")?.addEventListener("click", loadBlog);

    document.querySelector("#blog-search")?.addEventListener("input", e => {
        query = e.target.value;
        limit = STEP;
        renderBlog();
    });

    document.querySelector("#blog-author")?.addEventListener("change", e => {
        authorId = e.target.value;
        limit = STEP;
        renderBlog();
    });

    document.querySelector("#blog-more")?.addEventListener("click", () => {
        limit += STEP;
        renderBlog();
    });
}

export async function loadBlog() {
    bindControls();
    if (loading) return;
    loading = true;

    const retryBtn = document.querySelector("#blog-retry");
    if (retryBtn) retryBtn.disabled = true;

    try {
        showBlogState("loading");
        const [loadedPosts, loadedUsers] = await Promise.all([
            requestJSON(`${BASE_URL}/posts`),
            requestJSON(`${BASE_URL}/users`)
        ]);
        posts = Array.isArray(loadedPosts) ? loadedPosts : [];
        users = Array.isArray(loadedUsers) ? loadedUsers : [];
        limit = STEP;
        populateAuthors();
        renderBlog();
    } catch (err) {
        showBlogState("error", err.message);
    } finally {
        loading = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}
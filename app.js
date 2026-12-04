const guidePopup = document.getElementById("guide-popup");
const guideTitle = document.getElementById("guide-title");
const guideBody = document.getElementById("guide-body");
const openGuideBtn = document.getElementById("open-guide-btn");
const closeGuideBtn = document.getElementById("close-guide-btn");

const homePage = document.getElementById("home-page");
const loadingPage = document.getElementById("loading-page");
const tutorialPage = document.getElementById("tutorial-page");
const backHomeBtn = document.getElementById("back-home-btn");

const topLink = document.getElementById("top-link");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchError = document.getElementById("search-error");

const eggPopup = document.getElementById("easter-egg-popup");
const eggMedia = document.getElementById("egg-media");
const closeEggBtn = document.getElementById("close-egg-btn");

const startBtn = document.getElementById("start-btn");
const step1El = document.getElementById("step-1");

const commentForm = document.getElementById("comment-form");
const commentInput = document.getElementById("comment-input");
const commentSubmitBtn = commentForm.querySelector(".comment-submit-btn");
const commentList = document.getElementById("comment-list");
const commentCount = document.getElementById("comment-count");
const prevPageBtn = document.getElementById("prev-page-btn");
const nextPageBtn = document.getElementById("next-page-btn");
const currentPageNum = document.getElementById("current-page-num");

const LOADING_DURATION = 800;
let loadingTimer = null;
const COMMENTS_ENDPOINT = `${COMMENTS_CONFIG.supabaseUrl}/rest/v1/comments`;
let allComments = [];
let currentPage = 1;

function initGuidePopup() {
    guideTitle.textContent = GUIDE_CONFIG.title;
    guideBody.innerHTML = "";

    if (Array.isArray(GUIDE_CONFIG.paragraphs)) {
        GUIDE_CONFIG.paragraphs.forEach((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            guideBody.appendChild(p);
        });
    } else if (GUIDE_CONFIG.content) {
        guideBody.textContent = GUIDE_CONFIG.content;
    }
}

function openGuide() {
    guidePopup.hidden = false;
}

function closeGuide() {
    guidePopup.hidden = true;
}

function showPage(targetPage) {
    homePage.hidden = targetPage !== homePage;
    loadingPage.hidden = targetPage !== loadingPage;
    tutorialPage.hidden = targetPage !== tutorialPage;

    if (targetPage === homePage) {
        searchInput.value = "";
        searchError.textContent = "";
    }

    if (targetPage === tutorialPage) {
        loadComments();
    }

    window.scrollTo(0, 0);
}

function findRoute(rawInput) {
    const normalized = rawInput.trim().toLowerCase();
    if (!normalized) return null;

    return SEARCH_ROUTES.find((route) =>
        route.keywords.some((kw) => kw.toLowerCase() === normalized)
    ) || null;
}

function openEggPopup(route) {
    eggMedia.innerHTML = "";

    if (route.type === "image") {
        const img = document.createElement("img");
        img.src = route.src;
        img.alt = route.title || "Easter egg";
        eggMedia.appendChild(img);
    } else if (route.type === "video") {
        const video = document.createElement("video");
        video.src = route.src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        eggMedia.appendChild(video);
        video.play().catch(() => {});
    }

    history.pushState({ popup: "egg" }, "", "#egg");
    eggPopup.hidden = false;
}

function hideEggPopup() {
    eggPopup.hidden = true;
    eggMedia.innerHTML = "";
}

function closeEggPopup() {
    if (history.state && history.state.popup === "egg") {
        history.back();
    } else {
        hideEggPopup();
    }
}

function triggerRoute(route, returnPage = homePage) {
    searchError.textContent = "";
    clearTimeout(loadingTimer);
    showPage(loadingPage);

    loadingTimer = setTimeout(() => {
        if (route.type === "tutorial") {
            history.pushState({ page: "tutorial" }, "", "#tutorial");
            showPage(tutorialPage);
        } else if (route.type === "redirect") {
            window.location.href = route.url;
            loadingTimer = setTimeout(() => {
                if (!loadingPage.hidden) {
                    showPage(returnPage);
                }
            }, 1500);
        } else if (route.type === "image" || route.type === "video") {
            showPage(returnPage);
            openEggPopup(route);
        }
    }, LOADING_DURATION);
}

function getSupabaseHeaders() {
    const headers = {
        "apikey": COMMENTS_CONFIG.supabaseKey,
        "Content-Type": "application/json"
    };
    if (COMMENTS_CONFIG.supabaseKey.startsWith("eyJ")) {
        headers["Authorization"] = `Bearer ${COMMENTS_CONFIG.supabaseKey}`;
    }
    return headers;
}

function formatTimestamp(isoString) {
    const d = new Date(isoString);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

async function loadComments() {
    try {
        const res = await fetch(
            `${COMMENTS_ENDPOINT}?select=id,text,created_at&order=created_at.desc`,
            { headers: getSupabaseHeaders() }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        allComments = await res.json();
        renderComments();
    } catch (err) {
        console.error("Failed to load comments:", err);
        commentList.innerHTML = '<li class="comment-item">コメントを読み込めませんでした…</li>';
    }
}

async function postComment(text) {
    commentSubmitBtn.disabled = true;
    commentSubmitBtn.textContent = "送信中...";

    try {
        const res = await fetch(COMMENTS_ENDPOINT, {
            method: "POST",
            headers: {
                ...getSupabaseHeaders(),
                "Prefer": "return=representation"
            },
            body: JSON.stringify({ text })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const [inserted] = await res.json();
        allComments.unshift(inserted);
        currentPage = 1;
        renderComments();
        commentInput.value = "";
    } catch (err) {
        console.error("Failed to post comment:", err);
        alert("送信に失敗しました。少し待ってからもう一度お試しください。");
    } finally {
        commentSubmitBtn.disabled = false;
        commentSubmitBtn.textContent = "送信 →";
    }
}

function renderComments() {
    const pageSize = COMMENTS_CONFIG.pageSize || 10;
    const totalPages = Math.max(1, Math.ceil(allComments.length / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * pageSize;
    const pageItems = allComments.slice(start, start + pageSize);

    commentCount.textContent = allComments.length;
    currentPageNum.textContent = currentPage;
    prevPageBtn.disabled = currentPage <= 1;
    nextPageBtn.disabled = currentPage >= totalPages;

    commentList.innerHTML = "";
    pageItems.forEach((item) => {
        const li = document.createElement("li");
        li.className = "comment-item";

        const star = document.createElement("span");
        star.className = "comment-star";
        star.textContent = "★";

        const textSpan = document.createElement("span");
        textSpan.className = "comment-text";
        textSpan.textContent = item.text;

        const timeSpan = document.createElement("span");
        timeSpan.className = "comment-time";
        timeSpan.textContent = formatTimestamp(item.created_at);

        li.append(star, textSpan, timeSpan);
        commentList.appendChild(li);
    });
}

openGuideBtn.addEventListener("click", openGuide);
closeGuideBtn.addEventListener("click", closeGuide);

guidePopup.addEventListener("click", (event) => {
    if (event.target === guidePopup) {
        closeGuide();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!guidePopup.hidden) closeGuide();
    if (!eggPopup.hidden) closeEggPopup();
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = searchInput.value;
    if (!query.trim()) {
        searchError.textContent = "キーワードを入力してください。";
        searchInput.focus();
        return;
    }

    const matched = findRoute(query);
    if (!matched) {
        searchError.textContent = "該当するスレッドはありません。";
        return;
    }

    triggerRoute(matched);
});

searchInput.addEventListener("input", () => {
    searchError.textContent = "";
});

topLink.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(homePage);
});

backHomeBtn.addEventListener("click", () => {
    if (history.state && history.state.page === "tutorial") {
        history.back();
    } else {
        history.replaceState(null, "", window.location.pathname);
        showPage(homePage);
    }
});

closeEggBtn.addEventListener("click", closeEggPopup);

eggPopup.addEventListener("click", (event) => {
    if (event.target === eggPopup || event.target === eggMedia) {
        closeEggPopup();
    }
});

startBtn.addEventListener("click", () => {
    step1El.scrollIntoView({ behavior: "smooth", block: "center" });
});

tutorialPage.addEventListener("click", (event) => {
    const link = event.target.closest("[data-route]");
    if (!link) return;

    const matched = findRoute(link.dataset.route);
    if (matched) {
        triggerRoute(matched, tutorialPage);
    }
});

window.addEventListener("pageshow", (event) => {
    if (event.persisted || !loadingPage.hidden) {
        clearTimeout(loadingTimer);
        closeGuide();
        hideEggPopup();
        showPage(window.location.hash === "#tutorial" ? tutorialPage : homePage);
    } else if (window.location.hash === "#tutorial") {
        showPage(tutorialPage);
    } else if (!homePage.hidden) {
        searchInput.value = "";
    }
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !loadingPage.hidden) {
        clearTimeout(loadingTimer);
        showPage(window.location.hash === "#tutorial" ? tutorialPage : homePage);
    }
});

window.addEventListener("popstate", () => {
    closeGuide();
    hideEggPopup();
    if (window.location.hash === "#tutorial") {
        showPage(tutorialPage);
    } else {
        showPage(homePage);
    }
});

commentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = commentInput.value.trim();
    if (!text) return;
    postComment(text);
});

prevPageBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderComments();
    }
});

nextPageBtn.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(allComments.length / (COMMENTS_CONFIG.pageSize || 10)));
    if (currentPage < totalPages) {
        currentPage++;
        renderComments();
    }
});

initGuidePopup();
loadComments();

const chapterData = [
    ["게임 기본 개념", "레이드 · PMC · SCAV"],
    ["캐릭터와 아이템", "창고 · 장비 슬롯 · 아이템 정보"],
    ["키 설정 및 기본 조작", "키 설정 · 추천 설정 · 기본 조작"],
    ["미션과 상인", "미션 · 상인 · 플리마켓"],
    ["레이드 준비", "장비 구성 · 보험 · 레이드 입장"],
    ["레이드 진행", "맵 · 파밍 · 체력 · 탈출"],
    ["은신처", "시설 · 업그레이드 · 제작"]
].map(([title, description], index) => ({
    id: "chapter-" + String(index + 1).padStart(2, "0"),
    title,
    description
}));

const homeView = document.getElementById("home-view");
const navigation = document.getElementById("navigation");
const chapterList = document.getElementById("chapter-list");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");

let renderVersion = 0;
const chapterView = document.getElementById("chapter-view");
let contentPromise;

function isChapter(hash) {
    return chapterData.some(
        chapter => "#" + chapter.id === hash
    );
}

function buildNavigation() {
    navigation.innerHTML = `
        <a class="nav-link" href="#home">홈</a>
        <a class="nav-link" href="#chapters">가이드 목차</a>
    `;

    chapterList.innerHTML = "";

    chapterData.forEach((chapter, index) => {
        const number = String(index + 1).padStart(2, "0");

        navigation.insertAdjacentHTML("beforeend", `
            <a class="nav-link" href="#${chapter.id}">
                ${number}. ${chapter.title}
            </a>
        `);

        chapterList.insertAdjacentHTML("beforeend", `
            <a class="chapter-card" href="#${chapter.id}">
                <span class="chapter-number">${number}</span>
                <div class="chapter-info">
                    <h3>${chapter.title}</h3>
                    <p>${chapter.description}</p>
                </div>
                <span class="chapter-arrow">›</span>
            </a>
        `);
    });
}

function openMenu() {
    sidebar.classList.add("open");
    overlay.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

async function loadChapter(chapter, index, version) {
    const section = chapterView;

    const number = String(index + 1).padStart(2, "0");

    const previous = chapterData[index - 1];
    const next = chapterData[index + 1];

    const header = `
        <a class="back-link" href="#chapters">
            ← 목차로 돌아가기
        </a>
        <div class="eyebrow">CHAPTER ${number}</div>
        <h1>${chapter.title}</h1>
    `;

    const pagination = `
        <div class="chapter-pagination">
            <a href="${previous ? "#" + previous.id : "#chapters"}">
                ${previous ? "← 이전 챕터" : "← 목차"}
            </a>
            <a href="${next ? "#" + next.id : "#chapters"}">
                ${next ? "다음 챕터 →" : "목차로 돌아가기"}
            </a>
        </div>
    `;

    section.innerHTML = header + "<p>불러오는 중...</p>";

    try {
        if (!contentPromise) {
            contentPromise = fetch("content/chapters.html", {cache: "no-cache"})
                .then(response => {
                    if (!response.ok) throw new Error("콘텐츠 불러오기 실패");
                    return response.text();
                })
                .then(html => new DOMParser().parseFromString(html, "text/html"))
                .catch(error => { contentPromise = null; throw error; });
        }
        const source = await contentPromise;
        if (version !== renderVersion) return;
        const original = source.getElementById(chapter.id);
        const articles = original && Array.from(original.querySelectorAll(".guide-article"));
        if (!articles || !articles.length) throw new Error("본문 없음");
        section.innerHTML = header + articles.map(a => a.outerHTML).join("") + pagination;

    } catch (error) {
        if (version !== renderVersion) return;

        section.innerHTML = header + `
            <p class="pending">
                콘텐츠를 불러오지 못했습니다.
            </p>
            <button class="primary-button" data-retry>
                다시 시도
            </button>
        ` + pagination;
    }
}

async function renderPage() {
    const version = ++renderVersion;
    const hash = location.hash || "#home";

    const index = chapterData.findIndex(
        chapter => "#" + chapter.id === hash
    );

    const selected = index >= 0;

    document.querySelectorAll(".guide-chapter")
        .forEach(section => {
            section.hidden = true;
        });

    homeView.hidden = selected;

    closeMenu();
    if (selected) {
        const chapter = chapterData[index];
        const section = chapterView;

        section.hidden = false;

        await loadChapter(chapter, index, version);
    }

    if (version !== renderVersion) return;

    const activeHash = selected
        ? hash
        : hash === "#chapters"
            ? "#chapters"
            : "#home";

    document.querySelectorAll(".nav-link")
        .forEach(link => {
            const active =
                link.getAttribute("href") === activeHash;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

    closeMenu();

    requestAnimationFrame(() => {
        if (version !== renderVersion) return;

        if (activeHash === "#chapters") {
            document.getElementById("chapters")
                .scrollIntoView({ block: "start" });
        } else {
            window.scrollTo(0, 0);
        }
    });
}

function navigateTo(target) {
    const current = location.hash || "#home";

    if (current === target) {
        closeMenu();
        return;
    }

    if (isChapter(target)) {
        if (isChapter(current)) {
            // 챕터 이동 기록은 누적하지 않음
            history.replaceState(
                { guideV3: true },
                "",
                target
            );
        } else {
            // 뒤로 가기 시 홈으로 이동
            history.replaceState(
                { guideV3: true },
                "",
                "#home"
            );

            history.pushState(
                { guideV3: true },
                "",
                target
            );
        }

    } else if (isChapter(current)) {
        // 홈으로 복귀할 때 챕터 기록 제거
        if (target === "#chapters") {
            window.addEventListener("popstate", () => {
                history.replaceState(
                    { guideV3: true },
                    "",
                    "#chapters"
                );
                renderPage();
            }, { once: true });
        }

        history.back();
        return;

    } else {
        // 홈과 목차 사이의 이동도 기록하지 않음
        history.replaceState(
            { guideV3: true },
            "",
            target
        );
    }

    renderPage();
}

document.addEventListener("click", event => {
    const retry = event.target.closest("[data-retry]");

    if (retry) {
        renderPage();
        return;
    }

    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
    ) return;

    const target = link.getAttribute("href");

    if (
        target === "#home" ||
        target === "#chapters" ||
        isChapter(target)
    ) {
        event.preventDefault();
        navigateTo(target);
    }
});

menuToggle.addEventListener("click", () => {
    if (sidebar.classList.contains("open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

menuClose.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

window.addEventListener("popstate", renderPage);


history.scrollRestoration = "manual";

function initialize() {
    const initialHash = location.hash || "#home";

    // 외부에서 챕터로 직접 접속한 경우에도
    // 뒤로 가기 한 번으로 홈에 복귀하도록 구성
    if (isChapter(initialHash) && !history.state?.guideV3) {
        history.replaceState(
            { guideV3: true },
            "",
            "#home"
        );

        history.pushState(
            { guideV3: true },
            "",
            initialHash
        );
    } else {
        history.replaceState(
            { guideV3: true },
            "",
            initialHash
        );
    }

    buildNavigation();
    renderPage();
}

initialize();

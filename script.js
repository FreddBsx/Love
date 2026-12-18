const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
let lastTouchAt = Number.NEGATIVE_INFINITY;

function moveNoButton() {
    const padding = 8;
    const buttonRect = noBtn.getBoundingClientRect();
    const viewport = window.visualViewport;
    const viewportLeft = viewport?.offsetLeft ?? 0;
    const viewportTop = viewport?.offsetTop ?? 0;
    const viewportWidth = viewport?.width ?? window.innerWidth;
    const viewportHeight = viewport?.height ?? window.innerHeight;
    const minX = viewportLeft + padding;
    const minY = viewportTop + padding;
    const maxX = Math.max(minX, viewportLeft + viewportWidth - buttonRect.width - padding);
    const maxY = Math.max(minY, viewportTop + viewportHeight - buttonRect.height - padding);
    const randomX = Math.floor(minX + Math.random() * (maxX - minX + 1));
    const randomY = Math.floor(minY + Math.random() * (maxY - minY + 1));

    noBtn.classList.add("is-dodging");
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

function resetNoButtonPosition() {
    noBtn.classList.remove("is-dodging");
    noBtn.style.removeProperty("left");
    noBtn.style.removeProperty("top");
}

yesBtn.addEventListener("click", () => {
    question.textContent = "Yeah! I love you too!";
    gif.src = "https://raw.githubusercontent.com/DzarelDeveloper/img/main/gif.webp";
});

noBtn.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && document.activeElement !== noBtn) {
        moveNoButton();
    }
});

noBtn.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") {
        event.preventDefault();
        lastTouchAt = performance.now();
        moveNoButton();
    }
});

noBtn.addEventListener("focus", () => {
    if (noBtn.matches(":focus-visible")) {
        resetNoButtonPosition();
    }
});

noBtn.addEventListener("click", (event) => {
    const touchClick = event.pointerType === "touch"
        || (event.detail > 0 && performance.now() - lastTouchAt < 1000);
    if (touchClick) return;

    question.textContent = "No worries—I respect your answer.";
});

window.addEventListener("resize", () => {
    if (noBtn.classList.contains("is-dodging")) {
        moveNoButton();
    }
});

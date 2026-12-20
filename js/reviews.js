}
    //js/reviews.js
let reviews = [];
let currentIndex = 0;
let intervalId = null;
let controlsBound = false;

function renderSlide() {
    const reviewText = document.querySelector("#review-text");
    const reviewAuthor = document.querySelector("#review-author");
    const reviewStars = document.querySelector(".review-stars");
    const reviewCounter = document.querySelector("#review-counter");

    if (!reviews.length) {
        if (reviewText) reviewText.textContent = "Отзывов пока нет.";
        if (reviewAuthor) reviewAuthor.textContent = "";
        if (reviewCounter) reviewCounter.textContent = "00 / 00";
        return;
    }

    const review = reviews[currentIndex];
    if (reviewText) reviewText.textContent = review.text;
    if (reviewAuthor) reviewAuthor.textContent = review.author;
    if (reviewStars) {
        const rating = Number(review.rating) || 5;
        reviewStars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
        reviewStars.setAttribute("aria-label", `Оценка: ${rating} из 5`);
    }
    if (reviewCounter) {
        reviewCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
    }
}

export function nextSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

export function prevSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

export function startSlider() {
    if (!reviews.length || intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

export function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

export function setReviews(items) {
    stopSlider();
    reviews = Array.isArray(items) ? items.slice() : [];
    currentIndex = 0;

    if (!controlsBound) {
        controlsBound = true;
        const prevButton = document.querySelector("#prev-review");
        const nextButton = document.querySelector("#next-review");
        const sliderBox = document.querySelector("#reviews") || document.querySelector(".reviews-slider");

        prevButton?.addEventListener("click", prevSlide);
        nextButton?.addEventListener("click", nextSlide);
        sliderBox?.addEventListener("mouseenter", stopSlider);
        sliderBox?.addEventListener("mouseleave", startSlider);
    }

    renderSlide();
    if (reviews.length > 0) {
        startSlider();
    }
}

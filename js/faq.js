    //js/faq.js
let initialized = false;

export function initFAQ() {
    if (initialized) return;
    initialized = true;

    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach((btn, index) => {
        const item = btn.closest(".faq-item");
        const answer = item?.querySelector(".faq-answer");
        const icon = btn.querySelector("span");
        if (!item || !answer) return;

        answer.id = `faq-answer-${index + 1}`;
        btn.setAttribute("aria-controls", answer.id);
        btn.setAttribute("aria-expanded", "false");
        answer.hidden = true;
        item.classList.remove("active");
        if (icon) icon.textContent = "＋";

        btn.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            faqQuestions.forEach(other => {
                const otherItem = other.closest(".faq-item");
                const otherAnswer = otherItem?.querySelector(".faq-answer");
                const otherIcon = other.querySelector("span");
                if (!otherItem || !otherAnswer) return;

                otherItem.classList.remove("active");
                otherAnswer.hidden = true;
                other.setAttribute("aria-expanded", "false");
                if (otherIcon) otherIcon.textContent = "＋";
            });

            if (!isOpen) {
                item.classList.add("active");
                answer.hidden = false;
                btn.setAttribute("aria-expanded", "true");
                if (icon) icon.textContent = "−";
            }
        });
    });
}

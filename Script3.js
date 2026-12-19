//Лб №11

// Задание 01. Проверка исходной страницы
console.log("Hello, It's me");

// Задание 02. Находим кнопку темы
const themeBtn = document.querySelector('.theme-toggle');
console.log(themeBtn);

// Задание 03. Реакция на click
//themeBtn.addEventListener('click', (event) => {
  //  console.log("Тип события:", event.type);
    //console.log("Элемент:", event.target);
//});

// Задание 04.Переключаем тему
//themeBtn.addEventListener('click', () => {
  //  document.body.classList.toggle('dark-theme');
//});



// Задание 05. Иконка и aria-атрибуты


// Задание 06. Исследуем FAQ
const faqQuestion = document.querySelectorAll(".faq-question");

console.log("Количество вопросов:", faqQuestion.length);

faqQuestion.forEach((btn, index) => {
    const item = btn.closest(".faq-item");  //ближайший родитель
    const answer = item.querySelector(".faq-answer");
    const icon = btn.querySelector("span");

    // Подготавливаем доступность
    answer.id = `faq-answer-${index + 1}`;
    btn.setAttribute("aria-controls", answer.id);  //блок+кнопка ответа
    btn.setAttribute("aria-expanded", "false"); //показывает, открыт ли ответ

    // Изначально закрываем ответ
    answer.hidden = true;   //скрывает ответ
    item.classList.remove("active");
    icon.textContent = "＋";
});

// Задание 07–10. Работа FAQ
faqQuestion.forEach(btn => {
    btn.addEventListener("click", () => {

        const item = btn.closest(".faq-item");
        const answer = item.querySelector(".faq-answer");
        const icon = btn.querySelector("span");

        const isOpen = item.classList.contains("active");

        // Закрываем все вопросы
        faqQuestion.forEach(other => {
            const otherItem = other.closest(".faq-item");
            const otherAnswer = otherItem.querySelector(".faq-answer");
            const otherIcon = other.querySelector("span");

            otherItem.classList.remove("active");
            otherAnswer.hidden = true;

            other.setAttribute("aria-expanded", "false");
            otherIcon.textContent = "＋";
        });

        // Если вопрос был закрыт — открываем его
        if (!isOpen) {
            item.classList.add("active");
            answer.hidden = false;

            btn.setAttribute("aria-expanded", "true");
            icon.textContent = "−";
        }
    });
});
// Задание 11. Массив отзывов
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        rating: 5
    },
    {
        text: "«Отличный ресурс для обучения веб-разработке. Все понятно и по шагам!»",
        author: "Азамат И.",
        rating: 5
},
    {
        text: "«Нравится практический подход. Сразу применяю знания на практике Groving Landing.»",
        author: "Алина М.",
        rating: 5
    }
]
let currentIndex = 0;
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const prevButton = document.querySelector("#prev-review");
const nextButton = document.querySelector("#next-review");

function renderSlide() {
    const review = reviews[currentIndex];

    if (reviewText) reviewText.textContent = review.text;
    if (reviewAuthor) reviewAuthor.textContent = review.author;
    if (reviewStars) {
        reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
        reviewStars.setAttribute("aria-label", `Оценка: ${review.rating} из 5`);
    }
    if (reviewCounter) {
        reviewCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// Задание 15. Подключаем кнопки и показываем первый отзыв.
if (prevButton) {
    prevButton.addEventListener("click", prevSlide);
}
if (nextButton) {
    nextButton.addEventListener("click", nextSlide);
}

renderSlide(); //1-слайд при загрузке


//Команда	Что делает
//console.log()	Выводит информацию в консоль
//querySelector()	Находит первый элемент
//querySelectorAll()	Находит все подходящие элементы
//addEventListener()	Добавляет обработчик события
//classList.add()	Добавляет CSS - класс
//classList.remove()	Удаляет CSS - класс
//classList.toggle()	Переключает CSS - класс
//classList.contains()	Проверяет наличие класса
//setAttribute()	Устанавливает атрибут
//textContent	Изменяет текст элемента
//forEach()	Перебирает элементы
//closest()	Находит ближайшего подходящего родителя
//hidden	Скрывает или показывает элемент
//length	Возвращает количество элементов
//repeat()	Повторяет строку
//padStart()	Дополняет строку символами слева
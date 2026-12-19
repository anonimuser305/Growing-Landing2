console.log("Лабораторная работа №13");

// =====================================================
// Задания 02–04. ПОИСК ПРОЕКТОВ
// =====================================================

function searchProjects(projects, query = "") {

    query = query.trim().toLowerCase();

    return projects.filter(project =>

        project.title.toLowerCase().includes(query) ||

        project.description.toLowerCase().includes(query) ||

        project.technologies.some(tech =>
            tech.toLowerCase().includes(query)
        )
    );
}


// =====================================================
// Задание 02. ПОЛЕ ПОИСКА И КНОПКА ОЧИСТКИ
// =====================================================

const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
});


// =====================================================
// Задание 06. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ ФОРМЫ
// =====================================================

const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceInput = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

const messageCount = document.querySelector("#message-count");
const formFeedback = document.querySelector("#form-feedback");


// =====================================================
// Задание 08–10. РЕГУЛЯРНЫЕ ВЫРАЖЕНИЯ
// =====================================================

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phoneRe = /^\+996\d{9}$/;


// =====================================================
// Общая функция отображения ошибок
// =====================================================

function showResult(input, error, message) {

    error.textContent = message;

    input.classList.toggle("invalid", message !== "");

    input.classList.toggle("valid", message === "");

    input.setAttribute("aria-invalid", String(message !== ""));

    return message === "";
}


// =====================================================
// Задание 08. ВАЛИДАЦИЯ ИМЕНИ
// =====================================================

function validateName() {

    const name = nameInput.value.trim();

    let message = "";

    if (name.length < 2 || name.length > 50) {

        message = "Имя должно содержать от 2 до 50 символов.";

    } else if (!nameRe.test(name)) {

        message = "Используйте только буквы, пробелы и дефис.";
    }

    return showResult(nameInput, nameError, message);
}


// =====================================================
// Задание 09. ВАЛИДАЦИЯ EMAIL
// =====================================================

function validateEmail() {

    const email = emailInput.value.trim();

    const valid = emailRe.test(email);

    return showResult(
        emailInput,
        emailError,
        valid ? "" : "Введите корректный email."
    );
}


// =====================================================
// Задание 10. ВАЛИДАЦИЯ ТЕЛЕФОНА
// =====================================================

function validatePhone() {

    const phone = phoneInput.value
        .trim()
        .replace(/[\s()-]/g, "");

    const valid = phoneRe.test(phone);

    return showResult(
        phoneInput,
        phoneError,
        valid ? "" : "Введите номер в формате +996 (700) 123-456."
    );
}


// =====================================================
// Задание 11. МАСКА ТЕЛЕФОНА
// =====================================================

function formatPhone() {

    let digits = phoneInput.value.replace(/\D/g, "");

    // Убираем код страны, если пользователь его уже ввёл
    if (digits.startsWith("996")) {

        digits = digits.slice(3);
    }

    // Оставляем максимум девять цифр
    digits = digits.slice(0, 9);

    let result = digits
        ? `+996 (${digits.slice(0, 3)}`
        : "";

    if (digits.length > 3) {

        result += `) ${digits.slice(3, 6)}`;
    }

    if (digits.length > 6) {

        result += `-${digits.slice(6, 9)}`;
    }

    phoneInput.value = result;
}

phoneInput.addEventListener("input", formatPhone);


// Обработка Backspace на разделителях
phoneInput.addEventListener("keydown", event => {

    const position = phoneInput.selectionStart;

    const previousChar = phoneInput.value[position - 1];

    if (
        event.key === "Backspace" &&
        [" ", "(", ")", "-"].includes(previousChar)
    ) {

        event.preventDefault();

        let digits = phoneInput.value.replace(/\D/g, "");

        if (digits.startsWith("996")) {

            digits = digits.slice(3);
        }

        digits = digits.slice(0, 9);

        digits = digits.slice(0, -1);

        let result = digits
            ? `+996 (${digits.slice(0, 3)}`
            : "";

        if (digits.length > 3) {

            result += `) ${digits.slice(3, 6)}`;
        }

        if (digits.length > 6) {

            result += `-${digits.slice(6, 9)}`;
        }

        phoneInput.value = result;

        phoneInput.setSelectionRange(result.length, result.length);
    }
});


// =====================================================
// Задание 12. ВАЛИДАЦИЯ УСЛУГИ
// =====================================================

function validateService() {

    const valid = serviceInput.value !== "";

    return showResult(
        serviceInput,
        serviceError,
        valid ? "" : "Выберите услугу."
    );
}


// =====================================================
// Задание 12. ВАЛИДАЦИЯ СООБЩЕНИЯ
// =====================================================

function validateMessage() {

    const message = messageInput.value.trim();

    let error = "";

    if (message.length < 10 || message.length > 500) {

        error = "Сообщение должно содержать от 10 до 500 символов.";
    }

    return showResult(messageInput, messageError, error);
}


// =====================================================
// Задание 12. ВАЛИДАЦИЯ СОГЛАСИЯ
// =====================================================

function validateAgreement() {

    const valid = agreementInput.checked;

    return showResult(
        agreementInput,
        agreementError,
        valid ? "" : "Необходимо дать согласие."
    );
}


// =====================================================
// Задание 12. СЧЁТЧИК СИМВОЛОВ
// =====================================================

messageInput.addEventListener("input", () => {

    messageCount.textContent = messageInput.value.length;
});


// =====================================================
// Задание 13. ОБЩАЯ ВАЛИДАЦИЯ И ОТПРАВКА ФОРМЫ
// =====================================================

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    // Проверяем все шесть полей
    const a = validateName();

    const b = validateEmail();

    const c = validatePhone();

    const d = validateService();

    const e = validateMessage();

    const f = validateAgreement();

    // Если хотя бы одна проверка не пройдена
    if (!(a && b && c && d && e && f)) {

        formFeedback.textContent = "Пожалуйста, исправьте ошибки в форме.";

        return;
    }

    // Собираем данные формы
    const formData = new FormData(contactForm);

    const data = Object.fromEntries(formData);

    console.log("Данные формы:", data);

    // Показываем подтверждение
    formFeedback.textContent =
        "Спасибо! Ваша заявка успешно оформлена.";

    // Очищаем форму
    contactForm.reset();

    // Сбрасываем счётчик
    messageCount.textContent = "0";

    // Очищаем ошибки и классы
    const fields = [
        [nameInput, nameError],
        [emailInput, emailError],
        [phoneInput, phoneError],
        [serviceInput, serviceError],
        [messageInput, messageError],
        [agreementInput, agreementError]
    ];

    fields.forEach(([input, error]) => {

        error.textContent = "";

        input.classList.remove("invalid", "valid");

        input.removeAttribute("aria-invalid");
    });
});


// =====================================================
// Задание 14. СВЯЗЬ КНОПОК УСЛУГ С ФОРМОЙ
// =====================================================

// Заполняем список услуг на основе карточек
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    const serviceTitle = card.querySelector("h3");

    if (!serviceTitle) return;

    const option = document.createElement("option");

    option.value = serviceTitle.textContent.trim();

    option.textContent = serviceTitle.textContent.trim();

    serviceInput.appendChild(option);
});


// Обработка кнопок «Заказать»
const orderButtons = document.querySelectorAll(".service-order");

orderButtons.forEach(button => {

    button.addEventListener("click", () => {

        serviceInput.value = button.dataset.service;

        document.querySelector("#contact").scrollIntoView({
            behavior: "smooth"
        });

        nameInput.focus();
    });
});
// Лб №10
console.log("Лб №10");

// 01. Function Declaration: sayHello()
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02. Параметр и аргумент: greet(name)
function greet(name) {
    console.log(name);
}
greet("Алина");
greet("Айбек");

// 03. Несколько параметров: calculateTotal()
function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log(calculateTotal(500, 3));

// 04. Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

// 05. console.log() против return
function printNumber() {
    console.log(10);
}
const c = printNumber();
console.log(c);

function returnNumber() {
    return 10;
}
const b = returnNumber();
console.log(b);

// 06. Область видимости: getDeveloperInfo()
function getDeveloperInfo() {
    const info = developer.name;
    return info;
}
console.log(getDeveloperInfo());

// 07. Function Expression: getProjectCount
const getProjectCount = function() {
    return developer.projectCount;
};
console.log(getProjectCount());

// 08. Arrow Function: getExperience
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 09. Сравнение трёх способов
function first() {
    console.log("JavaScript");
}
first();

const second = function() {
    return "JavaScript";
};
console.log(second());

const third = () => "JavaScript";
console.log(third());

// 10. showSkills(skills)
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

// 11. createSkillTag(skill)
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill-tag");
    span.textContent = skill;

    return span;
}

// 12. renderSkills(skills)
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");

    container.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        const skillTag = createSkillTag(skills[i]);
        container.appendChild(skillTag);
    }
}

// 13. createServiceCard(service, index)
function createServiceCard(service, index) {
    const article = document.createElement("article");
    article.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "→";

    article.appendChild(icon);
    article.appendChild(number);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(arrow);
    // лб №13
    // Кнопка заказа услуги
    const orderButton = document.createElement("button");

    orderButton.type = "button";

    orderButton.classList.add("button", "button-primary", "service-order");

    orderButton.textContent = "Заказать";

    orderButton.dataset.service = service.title;

    article.appendChild(orderButton);

    return article;
}

// 14. renderServices(services)
function renderServices(services) {
    const container = document.querySelector("#services-list");

    container.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        container.appendChild(card);
    }
}

// 15. Добавление услуги и проверка
if (developer.services.length === 3) {
    developer.services.push({
        icon: "💻",
        title: "Веб-приложения",
        description: "Разработка современных веб-приложений."
    });
}

// Первоначальный вывод
renderSkills(developer.skills);
renderServices(developer.services);

// Проверка обновления карточек
developer.services[0].title = "Обновлённая услуга";
renderServices(developer.services);

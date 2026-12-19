//Лб №6
console.log(`Hi`);
 
const a = true;
const b = false;

console.log(a);
console.log(b);

let studentName = document.querySelector(`#name`);
let city = document.querySelector(`#city`);
let profession=document.querySelector(`#profession`);
let age = document.querySelector(`#age`);
let vop = document.querySelector(`#vop`);
let text = document.querySelector(`#text`);

studentName.textContent = `Абасова Амина Улановна`;
city.textContent = `Бишкек`;
profession.textContent=`Программный инженер`;
age.textContent=17;
vop.textContent = "Студент";
text.textContent = "Привет! Меня зовут Амина. Я учусь на программного инженера. Изучаю веб-разработку и мне нравится создавать веб-приложения, которые делают жизнь людей удобнее. В свобдоное время я узнаю о новых технологиях, занимаюсь спортом и играю в игры.";

let projects = document.querySelector(`#projects`);
let nprojects = document.querySelector(`#nprojects`);
let hzkaknapisat = document.querySelector(`#hzkaknapisat`);
let hours = document.querySelector(`#hours`);

projects.textContent = 8;
nprojects.textContent = 5;
hzkaknapisat.textContent = 1;
hours.textContent = 10000;

const f = 8;
const n = 5;

console.log("Первое число:", f);
console.log("Второе число:", n);

console.log("Всего:", p=f + n);
console.log("После +=3:", p += 3);
console.log("После -=10:", p -= 10);
console.log("После ++:", p++);
console.log("После --:", p--);
console.log("Среднее арифмет:", (f + n) / 2);
console.log("Произведение:", f*n);
console.log("Остаток от деления:", f % n);
console.log(Number("1886") - 37489728);

let studentName2 = "Амина";
let letter = "Growing Landing";
let profession2 = "Веб-разработчик";


let projects2 = document.querySelector(`#nproject h5`);

console.log("Длинна имени:", studentName2.length);
console.log("Название проекта:", letter.toUpperCase());
console.log("Профессия:", profession2.toLowerCase());
console.log("Конкатенция: ","Меня зовут " + studentName2 + ", я " + profession2 + ".");
console.log("Шаблонная строка:",  `Меня зовут ${studentName2}, я ${profession2}.`);
console.log("Текст до изменений: Название проекта");
projects2.textContent = letter;

const s = Number("Как дела ?");
const v = `14` + 5;

console.log("typeof имени:", typeof studentName2);
console.log("typeof возраста:", typeof age);
console.log("typeof статуса:", typeof a);
console.log("typeof `14`+5:", v);
console.log("typeof Number(`14`)-5)", Number(`14`) - 5);
console.log("typeof Number(`Как дела ? `):", s); 


//Лб №7

// ЗАДАНИЕ 1. УРОВЕНЬ РАЗРАБОТЧИКА

const labDeveloperName = "Амина";
const labProjectsCount = 8;
const labAgeValue = 30;
const labExperience = 1000;

let labLevel = "";
let labAgeStatus = "";
let labJuniorStatus = "";
let labProjectsError = "";

if (labProjectsCount < 0) {
    labLevel = "Некорректное количество проектов";
    labProjectsError = "Ошибка: количество проектов не может быть отрицательным";
} else if (labProjectsCount === 0) {
    labLevel = "Нет проектов";
} else if (labProjectsCount <= 2) {
    labLevel = "Новичок";
} else if (labProjectsCount <= 5) {
    labLevel = "Начинающий разработчик";
} else if (labProjectsCount <= 10) {
    labLevel = "Продвинутый разработчик";
} else {
    labLevel = "Опытный разработчик";
}

if (labAgeValue < 0) {
    labAgeStatus = "Некорректный возраст";
} else if (labAgeValue >= 18) {
    labAgeStatus = "Совершеннолетний";
} else {
    labAgeStatus = "Несовершеннолетний";
}

if (labProjectsCount < 0 || labAgeValue < 0 || labExperience < 0) {
    labJuniorStatus = "Невозможно определить";
} else if (
    labProjectsCount >= 3 &&
    labAgeValue >= 18 &&
    labExperience >= 6
) {
    labJuniorStatus = "Может претендовать на Junior";
} else {
    labJuniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#level").textContent = labLevel;
document.querySelector("#ageStatus").textContent = labAgeStatus;
document.querySelector("#juniorStatus").textContent = labJuniorStatus;
document.querySelector("#projectsError").textContent = labProjectsError;


// ЗАДАНИЕ 2. ДОСТУП И СКИДКА

const labUserRole = "student";
const labIsRegistered = true;
const labBasePrice = 10000;

let labAccessStatus = "";
let labDiscountPercent = 0;
let labDiscountAmount = 0;
let labFinalPrice = 0;
let labPriceError = "";

if (
    labIsRegistered === true &&
    labAgeValue >= 18 &&
    (labUserRole === "student" || labUserRole === "teacher")
) {
    labAccessStatus = "Доступ разрешён";
} else {
    labAccessStatus = "Доступ запрещён";
}

if (labUserRole === "student") {
    labDiscountPercent = 30;
} else if (labUserRole === "teacher") {
    labDiscountPercent = 20;
} else {
    labDiscountPercent = 0;
}

if (labBasePrice < 0) {
    labPriceError = "Ошибка: цена не может быть отрицательной";
} else {
    labDiscountAmount = labBasePrice * labDiscountPercent / 100;
    labFinalPrice = labBasePrice - labDiscountAmount;
}

document.querySelector("#accessStatus").textContent = labAccessStatus;
document.querySelector("#priceOutput").textContent = labBasePrice + " сом";
document.querySelector("#discountPercentOutput").textContent =
    labDiscountPercent + "%";
document.querySelector("#discountAmountOutput").textContent =
    labDiscountAmount + " сом";
document.querySelector("#finalPriceOutput").textContent =
    labFinalPrice + " сом";
document.querySelector("#priceError").textContent = labPriceError;


// ЗАДАНИЕ 3. ВЫБОР КАТЕГОРИИ ЧЕРЕЗ SELECT И SWITCH

const labProjectType = document.querySelector("#projectType").value;

let labCategoryName = ""; 
let labCategoryDescription = "";
let labCategoryExample = "";

switch (labProjectType) {
    case "web":
        labCategoryName = "Веб-сайт";
        labCategoryDescription = "Проект для работы в интернете";
        labCategoryExample = "Интернет-магазин";
        break;

    case "mobile":
        labCategoryName = "Мобильное приложение";
        labCategoryDescription = "Программа для мобильного устройства";
        labCategoryExample = "Приложение доставки";
        break;

    case "game":
        labCategoryName = "Игра";
        labCategoryDescription = "Интерактивный игровой проект";
        labCategoryExample = "2D-платформер";
        break;

    case "design":
        labCategoryName = "Дизайн";
        labCategoryDescription = "Разработка внешнего вида интерфейса";
        labCategoryExample = "Макет в Figma";
        break;

    case "other":
        labCategoryName = "Другое";
        labCategoryDescription = "Проект другой категории";
        labCategoryExample = "Собственный проект";
        break;

    default:
        labCategoryName = "Категория не найдена";
        labCategoryDescription = "Выбрана неизвестная категория";
        labCategoryExample = "Пример отсутствует";
}

document.querySelector("#categoryName").textContent = labCategoryName;
document.querySelector("#categoryDescription").textContent =
    labCategoryDescription;
document.querySelector("#categoryExample").textContent = labCategoryExample;


// ЗАДАНИЕ 4. ИТОГОВАЯ КАРТОЧКА

const labProjectCompleted = false;

let labProjectStatus = labProjectCompleted
    ? "Завершён"
    : "В разработке";

// Три проверки
let labCheckName = labDeveloperName !== "";
let labCheckAge = labAgeValue >= 0;
let labCheckProjects = labProjectsCount >= 0;

let labChecksText = "";

if (labCheckName) {
    labChecksText += "Имя указано: да. ";
} else {
    labChecksText += "Имя не указано. ";
}

if (labCheckAge) {
    labChecksText += "Возраст корректный: да. ";
} else {
    labChecksText += "Ошибка возраста. ";
}

if (labCheckProjects) {
    labChecksText += "Количество проектов корректное: да.";
} else {
    labChecksText += "Ошибка количества проектов.";
}

// Вывод итоговой карточки
document.querySelector("#summaryName").textContent = labDeveloperName;
document.querySelector("#summaryAge").textContent = labAgeValue + " лет";
document.querySelector("#summaryAgeStatus").textContent = labAgeStatus;
document.querySelector("#summaryProjects").textContent = labProjectsCount;
document.querySelector("#summaryLevel").textContent = labLevel;
document.querySelector("#summaryExperience").textContent =
    labExperience + " месяцев";
document.querySelector("#summaryJunior").textContent = labJuniorStatus;
document.querySelector("#summaryCategory").textContent = labCategoryName;
document.querySelector("#summaryDescription").textContent =
    labCategoryDescription;
document.querySelector("#summaryExample").textContent = labCategoryExample;
document.querySelector("#summaryAccess").textContent = labAccessStatus;
document.querySelector("#summaryBasePrice").textContent = labBasePrice + " сом";
document.querySelector("#summaryDiscount").textContent =
    labDiscountPercent + "% — " + labDiscountAmount + " сом";
document.querySelector("#summaryFinalPrice").textContent =
    labFinalPrice + " сом";
document.querySelector("#summaryProjectStatus").textContent = labProjectStatus;

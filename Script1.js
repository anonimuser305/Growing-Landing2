// Лб №8

// 2. Создайте developer    
const developer = {
    name: "Амина",
    position: "Frontend Developer",
    age: 19,
    projectCount: 8,
    monthsLearning: 15,
    isAvailable: true,

// 4. Добавьте contacts
    contacts: {
        email: "amina@pochta.com",
        phone: "+996 123 456 789",
        city: "Бишкек"
    }
};

// 3. Проверьте типы
console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);

// 5. Используйте квадратные скобки
const nnn = 'age';
developer[nnn]=897;


const a = 5;
console.log("a");

console.log(developer["nnn"]);
console.log(developer["name"]);
console.log(developer["contacts"]);
console.log(developer["city"]);

// 6. Измените свойства
console.log("Старая профессия:", developer.position);

developer.position = "JavaScript Developer";
developer.projectCount = 4;
developer["monthsLearning"] = 8;

developer["projectCount"]+=1;
developer["monthsLearning"]+=2;

console.log("Новая профессия:", developer.position);
console.log("Количество проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);

// 7. Добавьте свойства
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@amina_demo";

console.log(developer.status);
console.log(developer.contacts.telegram);

// 8. Проверьте через in
console.log("name" in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

//9. Сравните undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer);
console.log(developer.contacts.telegram === null);

// 10. Удалите временное свойство
developer.tempNote = "Временная запись";

console.log(developer.tempNote);

delete developer.tempNote;

console.log("tempNote" in developer);
console.log(developer.tempNote);

developer.contacts.telegram = null;

console.log("telegram" in developer.contacts);

// 11. Имя в .hero
document.querySelector("#developer-name").textContent = developer.name;

// 12. Профессия в .hero
document.querySelector("#developer-position").textContent = developer.position;

// 13. Город и email в #about
document.querySelector("#developer-city").textContent = developer.contacts.city;
document.querySelector("#developer-email").textContent = developer.contacts.email;

// 14. Статистика #statistics
document.querySelector("#projectCount").textContent = developer.projectCount;
document.querySelector("#monthsLearning").textContent = developer.monthsLearning;

// 15. Статус и итоговая проверка
if (developer.isAvailable === true) {
    document.querySelector("#isAvailable").textContent = "Открыт к новым проектам";
}
else {
        document.querySelector("#isAvailable").textContent = "Сейчас не принимаю проекты";
}








// Лб №9
console.log("Лб №9")

//Задание 1. Анализ Growing Landing
developer.skills=[
        "HTML", "CSS", "JavaScript", "Git", "Figma" 
    ];
console.log(developer.skills);

//Задание 3. Индексы массива
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length-1]);

//Задание 4. Изменяем элемент
console.log(developer.skills[2]);
developer.skills[2]="TypeScript";
console.log(developer.skills[2]);

//Задание 5. length и статистика
document.querySelector("#skills-count").textContent=developer.skills.length;

//Задание 6. Метод push()
developer.skills.push("React");
console.log(developer.skills.length);
document.querySelector("#skills-count").textContent=developer.skills.length; //++

//Задание 7. Метод pop()
const removedSkill=developer.skills.pop();
console.log(removedSkill);
document.querySelector("#skills-count").textContent=developer.skills.length; //++

// Задание 8. Цикл for
for (let i=0; i<developer.skills.length; i++) {
    console.log(developer.skills[i]);
}

//Задание 9. while и for...of
let i=0;
while (i<developer.skills.length) {
    console.log(developer.skills[i]);
    i++;
}

for (const skills of developer.skills) {
    console.log(skills);
}

//Задание 10. Вывод навыков в DOM
//const skillList=document.querySelector("#skills-list");
//if (skillList) {
  //  for (let i=0; i<developer.skills.length; i++) {
    //    const span =document.createElement("span");     //создание span элемента
      //  span.textContent=developer.skills[i];           //skills в span
        //skillList.appendChild(span);                    //вложенность
 //   }
//}

// Задание 11. Массив developer.services
developer.services = [
  { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
  { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
  { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." },
];

console.log(developer.services[0].title);
console.log(developer.services.length);

//Задание 12. Подготовка контейнера

//Задание 14. Четвёртая карточка через push()
developer.services.push( {
    icon:"⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
});

//Задание 13. Создание трёх карточек циклом
//const serviceses = document.querySelector("#services-list");

//for (i=0; i<developer.services.length; i++) {
  //  const service = developer.services[i];

    //const card=document.createElement("article");
    //card.classList.add("service-card");

    //const icon=document.createElement("div");
    //icon.classList.add("service-icon");
    //icon.textContent=service.icon;

    //const number=document.createElement("p");
    ///number.classList.add("card-number");
   // number.classList.add("service-icon");
    //number.textContent=String(i + 1).padStart(2, "0");


    //const title=document.createElement("h3");
    //title.classList.add("p");
    //title.textContent=service.title;

    //const description=document.createElement("p");
    //description.classList.add("p");
    //description.textContent=service.description;

    //const spanCardArrow=document.createElement("span");
    //spanCardArrow.classList.add("card-arrow");
    //spanCardArrow.textContent="→";

    //card.appendChild(icon);
    //card.appendChild(number);
    //card.appendChild(title);
    //card.appendChild(description);
    //card.appendChild(spanCardArrow);

    //serviceses.appendChild(card);

//}

// Задание 15. Проверка и защита
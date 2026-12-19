console.log("Лб №12");
// Задание 01. Массив проектов
const projects = [
// Лендинги
    {
        id: 1,
        title: "Creative Studio",
        description: "Современный сайт для творческой студии.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project-01.jpg"
    },
    {
        id: 2,
        title: "Travel World",
        description: "Сайт туристического агентства.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-02.jpg"
    },
    {
        id: 3,
        title: "Coffee House",
        description: "Лендинг уютной кофейни.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project-03.jpg"       
    },
    {
        id: 4,
        title: "Fitness Club",
        description: "Сайт спортивного клуба.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/project-04.jpg"
    },

        // Интернет-магазины
        {
            id: 5,
            title: "Fashion Store",
            description: "Интернет-магазин одежды.",
            category: "shop",
            technologies: ["HTML", "CSS", "JavaScript"],
            rating: 5,
            year: 2026,
            image: "images/project-05.jpg"
        },
        {
            id: 6,
            title: "Book Market",
            description: "Магазин книг и литературы.",
            category: "shop",
            technologies: ["HTML", "CSS"],
            rating: 4,
            year: 2025,
            image: "images/project-06.jpg"
        },
        {
            id: 7,
            title: "Tech Store",
            description: "Магазин современной электроники.",
            category: "shop",
            technologies: ["HTML", "JavaScript", "React"],
            rating: 5,
            year: 2026,
            image: "images/project-07.jpg"
        },
        {
            id: 8,
            title: "Flower Shop",
            description: "Онлайн-магазин цветов.",
            category: "shop",
            technologies: ["HTML", "CSS"],
            rating: 3,
            year: 2024,
            image: "images/project-08.jpg"
        },

        // Приложения
        {
            id: 9,
            title: "Task Manager",
            description: "Приложение для управления задачами.",
            category: "app",
            technologies: ["HTML", "CSS", "JavaScript"],
            rating: 5,
            year: 2026,
            image: "images/project-09.jpg"
        },
        {
            id: 10,
            title: "Weather App",
            description: "Приложение для просмотра погоды.",
            category: "app",
            technologies: ["HTML", "CSS", "JavaScript"],
            rating: 4,
            year: 2025,
            image: "images/project-10.jpg"
        },
        {
            id: 11,
            title: "Notes App",
            description: "Приложение для хранения заметок.",
            category: "app",
            technologies: ["HTML", "CSS"],
            rating: 5,
            year: 2024,
            image: "images/project-11.jpg"
        },
        {
            id: 12,
            title: "Portfolio App",
            description: "Интерактивное приложение-портфолио.",
            category: "app",
            technologies: ["HTML", "CSS", "React"],
            rating: 4,
            year: 2026,
            image: "images/project-12.jpg"
        }
    ];

    console.log("Всего проектов:", projects.length);


// Задание 02. HTML-структура
const projectsList = document.querySelector("#projects-list");
const portfolioControls = document.querySelector(".portfolio-controls");
const countElement = document.querySelector("#projects-count");

    if ((!projectsList) || (!portfolioControls) || (!countElement)) {
        console.error("Не найдены необходимые элементы портфолио!");
    }

    // Создаём выбор технологии
    const techLabel = document.createElement("label");
    techLabel.textContent = "Технология: ";

    const techSelect = document.createElement("select");
    techSelect.id = "tech";

    const techOptions = [
        ["all", "Все технологии"],
        ["HTML", "HTML"],
        ["CSS", "CSS"],
        ["JavaScript", "JavaScript"],
        ["React", "React"]
    ];

    techOptions.forEach(option => {
        const opt = document.createElement("option");
        opt.value = option[0];
        opt.textContent = option[1];
        techSelect.appendChild(opt);
    });

    techLabel.appendChild(techSelect);


    // Создаём выбор сортировки
    const sortLabel = document.createElement("label");
    sortLabel.textContent = "Сортировка: ";

    const sortSelect = document.createElement("select");
    sortSelect.id = "sort";

    const sortOptions = [
        ["default", "По умолчанию"],
        ["az", "Название A–Z"],
        ["za", "Название Z–A"],
        ["rating", "По рейтингу"],
        ["year", "Сначала новые"]
    ];

    sortOptions.forEach(option => {
        const opt = document.createElement("option");
        opt.value = option[0];
        opt.textContent = option[1];
        sortSelect.appendChild(opt);
    });

    sortLabel.appendChild(sortSelect);

    // Добавляем элементы на страницу
    const extraControls = document.createElement("div");
    extraControls.classList.add("portfolio-extra-controls");

    extraControls.style.display = "flex";
    extraControls.style.flexWrap = "wrap";
    extraControls.style.gap = "15px";
    extraControls.style.marginTop = "15px";

    extraControls.appendChild(techLabel);
    extraControls.appendChild(sortLabel);

    portfolioControls.appendChild(extraControls);


    // Меняем категорию portfolio на shop
    const categoryButtons = document.querySelectorAll(".filter-button");

    categoryButtons.forEach(button => {
        if (button.dataset.category === "portfolio") {
            button.dataset.category = "shop";
            button.textContent = "Магазины";
        }
    });


    // Создаём Empty State
    const emptyState = document.createElement("p");
    emptyState.id = "empty-state";
    emptyState.textContent = "Проекты не найдены. Попробуйте изменить фильтры.";
    emptyState.hidden = true;

    projectsList.after(emptyState);


    // Создаём кнопку Показать ещё
    const showMoreButton = document.createElement("button");
    showMoreButton.id = "show-more";
    showMoreButton.type = "button";
    showMoreButton.textContent = "Показать ещё";

    showMoreButton.style.marginTop = "20px";
    showMoreButton.style.padding = "12px 24px";
    showMoreButton.style.border = "none";
    showMoreButton.style.borderRadius = "10px";
    showMoreButton.style.background = "#7455e8";
    showMoreButton.style.color = "#fff";
    showMoreButton.style.fontWeight = "700";
    showMoreButton.style.cursor = "pointer";

    emptyState.after(showMoreButton);

// Задание 04.Названия проектов
    const projectNames = projects.map(project => project.title);

    console.log("Названия проектов:", projectNames);


// Задание 05.Проект по ID
    const foundProject = projects.find(project => project.id === 5);

    console.log("Найденный проект:", foundProject);

    const missingProject = projects.find(project => project.id === 100);

    console.log("Несуществующий проект:", missingProject);

    if (missingProject) {
        console.log(missingProject.title);
    } else {
        console.log("Проект с таким ID не найден.");
    }


// Задание 06. Проверка технологии
const hasReact = projects.some(project =>
        project.technologies.includes("React")
    );

    const hasPython = projects.some(project =>
        project.technologies.includes("Python")
    );

    console.log("Есть проекты с React:", hasReact);
    console.log("Есть проекты с Python:", hasPython);

// Задание 07.Создание карточки
    function createProjectCard(project) {

        const article = document.createElement("article");
        article.classList.add("project-card");

        article.classList.add(
            project.id % 2 === 0 ? "project-mint" : "project-lilac"
        );

        // Изображение проекта
        const art = document.createElement("div");
        art.classList.add("project-art");

        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.title;

        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";

        // Если изображение отсутствует, оставляем фон карточки
        img.addEventListener("error", () => {
            img.hidden = true;
        });

        const number = document.createElement("span");
        number.classList.add("art-big");
        number.textContent = String(project.id).padStart(2, "0");

        art.appendChild(img);
        art.appendChild(number);


        // Информация о проекте
        const meta = document.createElement("div");
        meta.classList.add("project-meta");

        const info = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const category = document.createElement("p");

        const categoryNames = {
            landing: "Лендинг",
            shop: "Магазин",
            app: "Приложение"
        };

        category.textContent = categoryNames[project.category];

        const technologies = document.createElement("p");

        technologies.textContent =
            "Технологии: " + project.technologies.join(" / ");

        const rating = document.createElement("p");
        rating.textContent = "Рейтинг: " + project.rating + "/5";

        const year = document.createElement("p");
        year.textContent = "Год: " + project.year;


        // Добавляем элементы в карточку
        info.appendChild(title);
        info.appendChild(description);
        info.appendChild(category);
        info.appendChild(technologies);
        info.appendChild(rating);
        info.appendChild(year);

        const arrow = document.createElement("span");
        arrow.textContent = "↗";

        meta.appendChild(info);
        meta.appendChild(arrow);

        article.appendChild(art);
        article.appendChild(meta);

        return article;
    }

// Задание 08. Динамический вывод
    function renderProjects(projectsToRender, limit = 4) {

        projectsList.textContent = "";

        const visibleProjects = projectsToRender.slice(0, limit);

        visibleProjects.forEach(project => {
            const card = createProjectCard(project);
            projectsList.appendChild(card);
        });
    }


// Задание 09. Категории
    function filterProjects(projects, category = "all") {

        if (category === "all") {
            return projects;
        }

        return projects.filter(project =>
            project.category === category
        );
    }


//Задание 10. Технологии

    function filterByTechnology(projects, technology = "all") {

        if (technology === "all") {
            return projects;
        }

        return projects.filter(project =>
            project.technologies.includes(technology)
        );
    }


// Задание 11. Сортировка
    function sortProjects(projects, sortBy = "default") {

        const sortedProjects = [...projects];

        switch (sortBy) {

            case "az":
                sortedProjects.sort((a, b) =>
                    a.title.localeCompare(b.title)
                );
                break;

            case "za":
                sortedProjects.sort((a, b) =>
                    b.title.localeCompare(a.title)
                );
                break;

            case "rating":
                sortedProjects.sort((a, b) =>
                    b.rating - a.rating
                );
                break;

            case "year":
                sortedProjects.sort((a, b) =>
                    b.year - a.year
                );
                break;
        }

        return sortedProjects;
    }


//Задание 12. Счётчик

    let limit = 4;

    function updateCounter(count) {

        const displayed = Math.min(count, limit);

        countElement.textContent =
            `Найдено: ${count} из ${projects.length} | Показано: ${displayed}`;
    }


//Задание 13. Показать ещё
    function showMore() {

        limit += 4;

        updateProjects();
    }

    showMoreButton.addEventListener("click", showMore);


//Задание 14. Empty State

    function updateEmptyState(filteredProjects) {

        emptyState.hidden = filteredProjects.length !== 0;

        showMoreButton.hidden =
            limit >= filteredProjects.length;
    }


//Задание 15. Единое обновление
  //  let category = "all";
   // let technology = "all";
//let sortBy = "default";

// Для Лб №13
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";



function updateProjects() {

    // 1. Поиск по названию, описанию и технологиям
    let result = projects;

    if (query.trim() !== "") {
        result = searchProjects(result, query);
    }

    // 2. Фильтрация по категории
    result = filterProjects(result, category);

    // 3. Фильтрация по технологии
    result = filterByTechnology(result, technology);

    // 4. Сортировка
    result = sortProjects(result, sortBy);

    // 5. Вывод карточек
    renderProjects(result, limit);

    // 6. Обновление счётчика
    updateCounter(result.length);

    // 7. Проверка пустого результата
    updateEmptyState(result);
}




    // Обработка нажатий на категории
    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            category = button.dataset.category;

            categoryButtons.forEach(item => {
                item.classList.remove("is-selected");
            });

            button.classList.add("is-selected");

            limit = 4;

            updateProjects();
        });
    });


    // Обработка выбора технологии
    techSelect.addEventListener("change", () => {

        technology = techSelect.value;

        limit = 4;

        updateProjects();
    });


    // Обработка сортировки
    sortSelect.addEventListener("change", () => {

        sortBy = sortSelect.value;

        limit = 4;

        updateProjects();
    });


    // Первоначальный вывод проектов
    updateProjects();


    // Проверка исходного массива
    console.log("Исходный массив projects:", projects);

console.log("Количество проектов:", projects.length);


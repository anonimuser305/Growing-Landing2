let services = [];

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

    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("button", "button-primary", "service-order");
    orderButton.textContent = "Заказать";
    orderButton.dataset.service = service.title;

    orderButton.addEventListener("click", () => {
        const serviceInput = document.querySelector("#contact-service");
        const nameInput = document.querySelector("#contact-name");
        if (serviceInput) serviceInput.value = service.title;
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
        nameInput?.focus();
    });

    article.append(icon, number, title, description, arrow, orderButton);
    return article;
}

function syncServiceSelect() {
    const serviceInput = document.querySelector("#contact-service");
    if (!serviceInput) return;

    const currentValue = serviceInput.value;
    serviceInput.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Выберите услугу";
    serviceInput.appendChild(placeholder);

    services.forEach(service => {
        const option = document.createElement("option");
        option.value = service.title;
        option.textContent = service.title;
        serviceInput.appendChild(option);
    });

    if ([...serviceInput.options].some(opt => opt.value === currentValue)) {
        serviceInput.value = currentValue;
    }
}

export function renderServices() {
    const container = document.querySelector("#services-list");
    if (!container) return;

    const cards = services.map((service, idx) => createServiceCard(service, idx));
    container.replaceChildren(...cards);
    syncServiceSelect();
}

export function setServices(items) {
    services = Array.isArray(items) ? items.slice() : [];
    renderServices();
}
// ===== 1. НАСТРОЙКИ В ПАМЯТИ БРАУЗЕРА =====
// Значения по умолчанию, пока человек ничего не менял
const defaultSettings = {
    darkMode: true,        // тёмная тема
    notifications: true,   // уведомления
    emailNews: false       // email-рассылки
};

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem("settings"));
        // Берём значения по умолчанию, а поверх них то, что сохранил человек
        return { ...defaultSettings, ...saved };
    } catch {
        return { ...defaultSettings };
    }
}

function saveSettings() {
    localStorage.setItem("settings", JSON.stringify(settings));
}

const settings = loadSettings();


// ===== 2. ТЕМА: тёмная и светлая =====
const themeButtons = document.querySelectorAll(".theme-toggle button");
const darkSwitch = document.getElementById("darkMode");

// Ставит тему на страницу и подсвечивает нужную кнопку (солнце или луну)
function applyTheme() {
    const theme = settings.darkMode ? "dark" : "light";
    document.documentElement.dataset.theme = theme;   // CSS по этому атрибуту меняет цвета

    themeButtons.forEach(function (button) {
        const isActive = button.dataset.themeValue === theme;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    darkSwitch.checked = settings.darkMode;           // переключатель в настройках тоже
}

// Клик по солнцу или луне в сайдбаре
themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        settings.darkMode = button.dataset.themeValue === "dark";
        saveSettings();
        applyTheme();
    });
});


// ===== 3. ПЕРЕКЛЮЧАТЕЛИ В НАСТРОЙКАХ =====
const switches = document.querySelectorAll(".switch input");

switches.forEach(function (checkbox) {
    checkbox.checked = settings[checkbox.id];          // id совпадает с именем настройки

    checkbox.addEventListener("change", function () {
        settings[checkbox.id] = checkbox.checked;
        saveSettings();

        if (checkbox.id === "darkMode") {
            applyTheme();
        }
    });
});

applyTheme();   // применяем тему сразу при загрузке страницы


// ===== 4. ЗАКАЗЫ =====
// Тестовые заказы. Когда появится бэкенд, список будет приходить с сервера,
// а этот кусок можно удалить.
const demoOrders = [
    {
        number: "123456",
        date: "24.11.2026",
        status: "delivered",
        total: 129970,
        images: ["../images/airpods.png", "../images/iphone.png", "../images/nike.png"]
    },
    {
        number: "123455",
        date: "18.11.2026",
        status: "shipping",
        total: 49990,
        images: ["../images/watch.png", "../images/hoodie.png"]
    },
    {
        number: "123454",
        date: "12.11.2026",
        status: "cancelled",
        total: 14990,
        images: ["../images/nike.png", "../images/nike.png"]
    }
];

// Как статус из данных показывается на странице
const statusNames = {
    delivered: "Доставлен",
    shipping: "В пути",
    cancelled: "Отменён"
};

const ordersList = document.getElementById("orders-list");

function loadOrders() {
    const saved = localStorage.getItem("orders");

    if (saved === null) {
        return demoOrders;
    }

    try {
        return JSON.parse(saved);
    } catch {
        return [];
    }
}

// 129970 -> "129 970 ₽"
function formatPrice(number) {
    return number.toLocaleString("ru-RU") + " ₽";
}

// Создаёт одну строку заказа
function createOrder(order) {
    const li = document.createElement("li");
    li.className = "order";

    // Шаблон строки (пустой)
    li.innerHTML = `
        <div class="order-number">
            <strong></strong>
            <span></span>
        </div>
        <div class="order-images"></div>
        <span class="status"></span>
        <div class="order-price"></div>
        <a class="details-button">Подробнее</a>
    `;

    // Подставляем данные
    li.querySelector(".order-number strong").textContent = "№" + order.number;
    li.querySelector(".order-number span").textContent = "от " + order.date;
    li.querySelector(".order-price").textContent = formatPrice(order.total);
    li.querySelector(".details-button").href = "order.html?id=" + order.number;

    const status = li.querySelector(".status");
    status.textContent = statusNames[order.status] || order.status;
    status.classList.add(order.status);   // цвет значка зависит от статуса

    // Картинки товаров заказа
    const imagesBox = li.querySelector(".order-images");
    order.images.forEach(function (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Товар из заказа";
        imagesBox.appendChild(img);
    });

    return li;
}

function renderOrders() {
    const orders = loadOrders();
    ordersList.innerHTML = "";

    if (orders.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "У вас пока нет заказов";
        ordersList.appendChild(empty);
        return;
    }

    // В карточке показываем только три последних заказа, остальные на странице «Все заказы»
    orders.slice(0, 3).forEach(function (order) {
        ordersList.appendChild(createOrder(order));
    });
}

renderOrders();


// ===== 5. ВЫХОД ИЗ АККАУНТА =====
document.getElementById("logout").addEventListener("click", function () {
    const sure = confirm("Вы действительно хотите выйти из аккаунта?");

    if (sure) {
        // Пока бэкенда нет, просто сообщение.
        // Позже тут будет запрос на сервер и переход на страницу входа.
        alert("Вы вышли из аккаунта");
    }
});
// ===== 1. БЕРЁМ НУЖНЫЕ ЭЛЕМЕНТЫ СО СТРАНИЦЫ =====
const list = document.getElementById("cart-items");   // сюда будут добавляться карточки
const totalEl = document.getElementById("total");     // сюда пишем сумму


// ===== 2. ТЕСТОВЫЕ ТОВАРЫ =====
// Пока главное меню не готово, берём эти товары, чтобы было что смотреть.
// Когда главное меню начнёт само класть товары в корзину — этот кусок можно удалить.
const demoCart = [
    { id: 1, name: "AirPods Pro", price: 24990, image: "../images/airpods.png", quantity: 1 },
    { id: 2, name: "iPhone 16", price: 89990, image: "../images/iphone.png", quantity: 1 },
    { id: 3, name: "Nike Air Force 1", price: 14990, image: "../images/nike.png", quantity: 1 }
];


// ===== 3. КОРЗИНА В ПАМЯТИ БРАУЗЕРА =====
// localStorage — это маленькое хранилище в браузере.
// Данные в нём остаются, даже если закрыть вкладку.
// Главное меню потом будет класть товары в то же место, под тем же именем "cart".

function loadCart() {
    const saved = localStorage.getItem("cart");

    // Если в памяти ничего нет — берём тестовые товары
    if (saved === null) {
        return demoCart;
    }

    try {
        return JSON.parse(saved);   // превращаем текст обратно в список товаров
    } catch {
        return [];                  // если там что-то сломанное — корзина пустая
    }
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));   // превращаем список в текст и сохраняем
}

let cart = loadCart();


// ===== 4. ПОМОЩНИКИ =====

// 129970 -> "129 970 ₽"
function formatPrice(number) {
    return number.toLocaleString("ru-RU") + " ₽";
}

function updateTotal() {
    let sum = 0;
    for (const item of cart) {
        sum += item.price * item.quantity;   // цена × количество
    }
    totalEl.textContent = formatPrice(sum);
}


// ===== 5. СОЗДАНИЕ ОДНОЙ КАРТОЧКИ ТОВАРА =====
function createCard(item) {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.dataset.id = item.id;   // запоминаем номер товара в самой карточке

    // Шаблон карточки (пустой, без названия и цены)
    li.innerHTML = `
        <img alt="">
        <div class="info">
            <h3></h3>
            <p class="price"></p>
        </div>
        <div class="quantity">
            <button type="button" class="minus" aria-label="Уменьшить количество"><i data-lucide="minus"></i></button>
            <span></span>
            <button type="button" class="plus" aria-label="Увеличить количество"><i data-lucide="plus"></i></button>
        </div>
        <button type="button" class="remove" aria-label="Удалить товар"><i data-lucide="trash-2"></i></button>
    `;

    // Подставляем данные товара в шаблон
    const img = li.querySelector("img");
    img.src = item.image;
    img.alt = item.name;
    li.querySelector("h3").textContent = item.name;
    li.querySelector(".price").textContent = formatPrice(item.price);
    li.querySelector(".quantity span").textContent = item.quantity;

    return li;
}


// ===== 6. ПОКАЗАТЬ ВСЮ КОРЗИНУ =====
function render() {
    list.innerHTML = "";   // сначала очищаем список

    if (cart.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "В корзине пока пусто";
        list.appendChild(empty);
    } else {
        for (const item of cart) {
            list.appendChild(createCard(item));
        }
    }

    updateTotal();
    lucide.createIcons();   // рисуем иконки в новых карточках
}


// ===== 7. КЛИКИ: плюс, минус, удалить =====
// Вешаем один обработчик на весь список, а не на каждую кнопку.
// Так работает и для карточек, которые появятся позже.
list.addEventListener("click", function (event) {
    const button = event.target.closest("button");   // по какой кнопке кликнули
    if (!button) {
        return;
    }

    const card = button.closest(".cart-item");       // в какой она карточке
    const id = Number(card.dataset.id);
    const item = cart.find(function (product) {
        return product.id === id;
    });

    if (button.classList.contains("plus")) {
        item.quantity++;
    } else if (button.classList.contains("minus")) {
        if (item.quantity > 1) {                     // меньше 1 штуки нельзя
            item.quantity--;
        }
    } else if (button.classList.contains("remove")) {
        cart = cart.filter(function (product) {      // оставляем все товары, кроме этого
            return product.id !== id;
        });
    }

    saveCart();
    render();
});


// ===== 8. ЗАПУСК =====
render();
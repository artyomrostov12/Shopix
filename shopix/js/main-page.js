/* ---------- Слайдер ---------- */
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;

function show(n) {
    current = (n + slides.length) % slides.length;

    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

document.querySelector('.next').onclick = () => show(current + 1);
document.querySelector('.prev').onclick = () => show(current - 1);

dots.forEach((dot, i) => {
    dot.onclick = () => show(i);
});

setInterval(() => show(current + 1), 5000);


/* ---------- Светлая / тёмная тема ---------- */
const themeButtons = document.querySelectorAll('[data-theme-value]');

function setTheme(theme) {
    document.body.classList.toggle('light', theme === 'light');

    themeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.themeValue === theme);
    });

    localStorage.setItem('theme', theme);
}

themeButtons.forEach(btn => {
    btn.onclick = () => setTheme(btn.dataset.themeValue);
});

setTheme(localStorage.getItem('theme') || 'dark');


/* ---------- Корзина: - 1 + ---------- */
document.querySelectorAll('.to-cart').forEach(cartBtn => {
    let count = 0;

    const counter = document.createElement('div');
    counter.className = 'counter';
    counter.innerHTML =
        '<button type="button" class="minus">−</button>' +
        '<span>1</span>' +
        '<button type="button" class="plus">+</button>';

    cartBtn.after(counter);

    const number = counter.querySelector('span');

    function update() {
        if (count === 0) {
            counter.style.display = 'none';
            cartBtn.style.display = 'flex';
        } else {
            number.textContent = count;
            cartBtn.style.display = 'none';
            counter.style.display = 'flex';
        }
    }

    cartBtn.onclick = () => { count = 1; update(); };
    counter.querySelector('.plus').onclick = () => { count++; update(); };
    counter.querySelector('.minus').onclick = () => { count--; update(); };
});
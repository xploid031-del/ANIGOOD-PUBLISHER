// script.js — общие интерактивные функции сайта ANIGOOD.

// 1. Мобильное меню: по нажатию на кнопку .menu открываем/закрываем nav.
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

if (menu && nav) {
    menu.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        // aria-expanded сообщает браузеру и вспомогательным технологиям, открыто ли меню.
        menu.setAttribute('aria-expanded', String(open));
    });
}

// 2. Плавное появление элементов с классом .reveal при прокрутке страницы.
const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Перестаём наблюдать за блоком после первого появления.
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
});

// 3. Форма вступления: собирает введённые данные в TXT-файл и открывает Discord.
// ВАЖНО: этот код НЕ отправляет заявку на сервер автоматически. Пользователь сам
// скачивает TXT-файл и отправляет его команде в открывшемся Discord.
const form = document.querySelector('#applicationForm');

if (form) {
    form.addEventListener('submit', event => {
        event.preventDefault();

        const data = new FormData(form);
        const message = `Заявка в ANIMA CUT / ANIGOOD\n
Имя/ник: ${data.get('name')}\nВозраст: ${data.get('age')}\nНаправление: ${data.get('role')}\nПортфолио: ${data.get('portfolio') || 'не указано'}\nО себе: ${data.get('about')}`;

        // Создаём временный текстовый файл с данными формы.
        const blob = new Blob([message], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = 'ANIGOOD-application.txt';
        downloadLink.click();
        URL.revokeObjectURL(url);

        // Открываем Discord студии в новой вкладке.
        window.open('https://discord.gg/rdAdKfC3u8', '_blank', 'noopener');

        // Показываем пользователю подсказку под формой, если она есть.
        const hint = form.querySelector('.form-hint');
        if (hint) {
            hint.textContent = 'Заявка сохранена в TXT. Открылся Discord — отправь файл команде.';
        }
    });
}

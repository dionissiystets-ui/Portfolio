document.addEventListener('DOMContentLoaded', () => {
    // 1. Оголошуємо всі елементи
    const menuOpen = document.querySelector('#menu-open'); // Твій бургер
    const menuClose = document.querySelector('#menu-close'); // Твій хрестик
    const navMenu = document.querySelector('#nav-menu'); // Саме меню
    const overlay = document.querySelector('#overlay'); // Фон
    
    // Елементи теми
    const themeBtnDesktop = document.getElementById('theme-toggle-desktop');
    const themeBtnMobile = document.getElementById('theme-toggle-mobile');
    const body = document.body;

    // --- ЛОГІКА МЕНЮ ---

    // Функція відкриття
    const openMenu = () => {
        if (navMenu && overlay) {
            navMenu.classList.add('active');
            overlay.classList.add('active');
            body.style.overflow = 'hidden';
        }
    };

    // Функція закриття
    const closeMenu = () => {
        if (navMenu && overlay) {
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            body.style.overflow = 'auto';
        }
    };

    // Слухаємо клік по бургеру
    if (menuOpen) {
        menuOpen.addEventListener('click', (e) => {
            e.stopPropagation(); // Зупиняємо спливання
            openMenu();
        });
    }

    // Слухаємо клік по хрестику
    if (menuClose) {
        menuClose.addEventListener('click', (e) => {
            e.preventDefault();
            closeMenu();
        });
    }

    // Закриття при кліку на фон (overlay)
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Закриття при кліку на будь-яке посилання в меню
    const navLinks = document.querySelectorAll('.nav-item');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Закриття при кліку поза межами меню (на пусте місце)
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active')) {
            // Якщо клік був НЕ по меню і НЕ по кнопці відкриття
            if (!navMenu.contains(e.target) && !menuOpen.contains(e.target)) {
                closeMenu();
            }
        }
    });


    // --- ЛОГІКА ТЕМИ ---

    function updateThemeUI(isDark) {
        const themeIcons = document.querySelectorAll('.theme-btn i');
        themeIcons.forEach(icon => {
            if (isDark) {
                icon.classList.replace('fa-sun', 'fa-moon');
            } else {
                icon.classList.replace('fa-moon', 'fa-sun');
            }
        });
    }

    function toggleTheme() {
        body.classList.toggle('dark');
        const isDark = body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeUI(isDark);
    }

    if (themeBtnDesktop) themeBtnDesktop.addEventListener('click', toggleTheme);
    if (themeBtnMobile) themeBtnMobile.addEventListener('click', toggleTheme);

    // Перевірка теми при завантаженні
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark');
        updateThemeUI(true);
    }
});
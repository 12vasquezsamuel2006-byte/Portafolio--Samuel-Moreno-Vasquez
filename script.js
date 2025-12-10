// Elementos del menú hamburguesa
const btnMenu = document.getElementById('btnMenu');
const menu = document.getElementById('menu');
const overlay = document.getElementById('overlay');
const menuLinks = document.querySelectorAll('.menu a');

// Toggle menú al hacer clic en el botón hamburguesa
btnMenu.addEventListener('click', () => {
    btnMenu.classList.toggle('active');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
});

// Cerrar menú al hacer clic en el overlay
overlay.addEventListener('click', () => {
    btnMenu.classList.remove('active');
    menu.classList.remove('active');
    overlay.classList.remove('active');
});

// Cerrar menú al hacer clic en un enlace
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        btnMenu.classList.remove('active');
        menu.classList.remove('active');
        overlay.classList.remove('active');
    });
});

// Scroll suave para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
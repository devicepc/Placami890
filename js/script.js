document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');

    menuToggle.addEventListener('click', function() {
        // Alterna la clase 'nav-abierto' en el elemento nav
        nav.classList.toggle('nav-abierto');
        
        // Actualiza el atributo ARIA para accesibilidad
        const isExpanded = nav.classList.contains('nav-abierto');
        menuToggle.setAttribute('aria-expanded', isExpanded);
    });
});
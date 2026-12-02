document.addEventListener('DOMContentLoaded', () => {
    
    //FUNCIONALIDAD DEL CARRUSEL Y HERO

    const slideMessages = [
        "Comienza Tu Aventura Eco-Turística!",
        "¡Siente la adrenalina pura en el majestuoso Oasis de Huacachina!",
        "¡Conéctate con la paz sagrada de la imponente Laguna Humantay!",
        "¡Explora la biodiversidad viva remando por los ríos de Tambopata!",
        "¡Sé parte de una expedición inolvidable por el místico Río Amazonas!"
    ];

    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsNav = document.getElementById('dotsNav');
    const heroBtnDynamic = document.getElementById('heroBtnDynamic');

    let currentSlide = 0;
    let autoTimer = null;

    if (slides.length > 0 && dotsNav) {

        // Generar puntos de navegación

        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => gotoSlide(index));
            dotsNav.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function gotoSlide(index) {
            slides[currentSlide].classList.remove('active');
            if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

            currentSlide = (index + slides.length) % slides.length;

            slides[currentSlide].classList.add('active');
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');

            if (heroBtnDynamic) {
                heroBtnDynamic.classList.add('fade-out');
                setTimeout(() => {
                    heroBtnDynamic.textContent = slideMessages[currentSlide] || slideMessages[0];
                    heroBtnDynamic.classList.remove('fade-out');
                }, 300);
            }

            resetAutoSlide();
        }

        function nextSlide() { gotoSlide(currentSlide + 1); }
        function prevSlide() { gotoSlide(currentSlide - 1); }

        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        function startAutoSlide() { autoTimer = setInterval(nextSlide, 5000); }
        function resetAutoSlide() { clearInterval(autoTimer); startAutoSlide(); }

        startAutoSlide();
    }


    // FUNCIONALIDAD DEL FORMULARIO DE OPINIÓN
    const form = document.getElementById('opinionForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por compartir tu opinión con Nativa Perú Eco Tours!');
            form.reset();
        });
    }
});

// MOSTRAR DIALOG PROMOCIONAL TRAS 3 SEGUNDOS
    const promoDialog = document.getElementById('promoDialog');
    if (promoDialog && !sessionStorage.getItem('promoMostrada')) {
        setTimeout(() => {
            if (window.bootstrap && window.bootstrap.Dialog) {
                window.bootstrap.Dialog.getOrCreateInstance(promoDialog).show();
            } else if (typeof promoDialog.showModal === 'function') {
                promoDialog.showModal();
            }
            sessionStorage.setItem('promoMostrada', 'true');
        }, 3000);
    }
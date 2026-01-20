document.addEventListener('DOMContentLoaded', function () {
    // === BACKGROUND MUSIC (controlled via existing <audio> tag) ===
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
        // Try to resume if user previously unmuted
        const wasPlaying = localStorage.getItem('musicPlaying') === 'true';
        if (wasPlaying) {
            bgMusic.muted = false;
            bgMusic.play().catch(e => console.log("Auto-play blocked:", e));
        }

        // Unmute on first user interaction (required by browsers)
        function unmuteMusic() {
            bgMusic.muted = false;
            bgMusic.play().catch(e => console.log("Play failed:", e));
            localStorage.setItem('musicPlaying', 'true');
            document.removeEventListener('click', unmuteMusic);
            document.removeEventListener('touchstart', unmuteMusic);
        }

        document.addEventListener('click', unmuteMusic, { once: true });
        document.addEventListener('touchstart', unmuteMusic, { once: true });
    }

    // === SLIDER LOGIC (only runs if slider exists) ===
    const slider = document.getElementById('slider');
    if (slider) {
        const slides = document.querySelectorAll('.slide');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dotsContainer = document.getElementById('dotsContainer');

        let currentIndex = 0;
        const totalSlides = slides.length;

        // Create dots
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.dot');

        function updateSlider() {
            slider.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            updateSlider();
            resetAutoSlide();
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
            resetAutoSlide();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
            resetAutoSlide();
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        let autoSlideInterval = setInterval(nextSlide, 5000);

        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') nextSlide();
            else if (e.key === 'ArrowLeft') prevSlide();
        });
    }

    // === HEADER HIDE ON SCROLL (works on ALL pages) ===
    const header = document.querySelector('.header');
    if (header) {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (window.scrollY > lastScrollY && window.scrollY > 10) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
            lastScrollY = window.scrollY;
        }, { passive: true });
    }
});
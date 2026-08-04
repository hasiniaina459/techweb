let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    updateCarousel();
});

function moveSlide(n) {
    const items = document.querySelectorAll('.carousel-item');
    if (!items.length) return;
    currentIndex = (currentIndex + n + items.length) % items.length;
    updateCarousel();
}

function currentSlide(n) {
    currentIndex = n - 1;
    updateCarousel();
}

function updateCarousel() {
    const track = document.querySelector('.carousel-slide');
    const items = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');

    if (!track || !items.length) return;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentIndex]) {
        dots[currentIndex].classList.add('active');
    }
}

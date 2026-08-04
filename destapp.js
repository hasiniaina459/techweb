let slide = 1;

document.addEventListener('DOMContentLoaded', () => {
    showSlide(slide);
});

function moveSlide(n) {
    showSlide(slide += n);
}

function currentSlide(n) {
    showSlide(slide = n);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.arrondissement');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) return;

    if (n > slides.length) { slide = 1; }
    if (n < 1) { slide = slides.length; }

    for (const s of slides) {
        s.style.display = "none";
    }
    for (const dot of dots) {
        dot.classList.remove('active');
    }

    slides[slide - 1].style.display = "block";
    if (dots[slide - 1]) {
        dots[slide - 1].classList.add('active');
    }
}

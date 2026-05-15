// 1. Slider
let current = 0;
const slides = document.querySelectorAll('.slide');
function moveSlide(n) {
    slides[current].classList.remove('active');
    current = (current + n + slides.length) % slides.length;
    slides[current].classList.add('active');
}

// 2. Accordion
function toggleAccordion(btn) {
    const content = btn.nextElementSibling;
    content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
}

// 3. Modal Window
function openModal(img) {
    document.getElementById("myModal").style.display = "block";
    document.getElementById("img01").src = img.src;
}
function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

// 4. Scroll to top
window.onscroll = function () {
    const btn = document.getElementById("scrollTopBtn");
    btn.style.display = (window.scrollY > 300) ? "block" : "none";
};
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
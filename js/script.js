/* =========================================================
   MOBILE NAVBAR TOGGLE
========================================================= */

const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");

navToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("show");
});


/* =========================================================
   FAQ ACCORDION
========================================================= */

document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});


/* =========================================================
   TESTIMONIAL SLIDER (FADE + AUTOPLAY)
========================================================= */

const track = document.querySelector('.testimonial-track');
const slides = Array.from(track.children);

const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');

const dotsNav = document.querySelector('.slider-dots');
const dots = Array.from(dotsNav.children);

let currentIndex = 0;

/* Aktifkan slide pertama */
slides[0].classList.add('active');
dots[0].classList.add('active');


/* ============================
   UPDATE SLIDER (FADE MODE)
============================ */

function updateSlider() {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        dots[i].classList.remove('active');
    });

    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}


/* ============================
   NAVIGATION BUTTONS
============================ */

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
    stopAutoplay();
    resumeAutoplayWithDelay();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
    stopAutoplay();
    resumeAutoplayWithDelay();
});


/* ============================
   DOTS NAVIGATION
============================ */

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlider();
        stopAutoplay();
        resumeAutoplayWithDelay();
    });
});


/* ============================
   AUTOPLAY FEATURE
============================ */

const autoplayInterval = 4000;
let autoplay = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}, autoplayInterval);


/* Hentikan autoplay saat berinteraksi */
function stopAutoplay() {
    clearInterval(autoplay);
    autoplay = null;
}

/* Lanjut autoplay setelah 6 detik */
function resumeAutoplayWithDelay() {
    setTimeout(() => {
        if (!autoplay) {
            autoplay = setInterval(() => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateSlider();
            }, autoplayInterval);
        }
    }, 6000);
}

// Initialize Swiper
const swiper = new Swiper(".services-swiper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 30,
  slidesPerView: 1,
  centeredSlides: true,
  autoplay: { delay: 3500, disableOnInteraction: false },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
  pagination: { el: ".swiper-pagination", clickable: true },
});

// Navbar scroll effect (optional)
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

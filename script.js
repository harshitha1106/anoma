const OpenButton=document.querySelector("#menu-open-button");
const navLinks=document.querySelectorAll(".nav-menu .nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu")});
});
OpenButton.addEventListener("click",()=>{
    document.body.classList.add("show-mobile-menu");
});
const CloseBtn=document.querySelector("#menu-close-button");
CloseBtn.addEventListener("click",()=>{
    document.body.classList.remove("show-mobile-menu");
});

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor:true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
// responsive breakpoint
  breakpoints:{
    0:{
        slidesPerView:1
    },
    768:{
        slidesPerView:2
    },
    1024:{
        slidesPerView:3
    },
  }
});
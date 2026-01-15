const swiper = new Swiper('.basic-swiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

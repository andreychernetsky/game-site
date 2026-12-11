// Карусель первого экрана.
// Библиотека Swiper лежит рядом, в assets/vendor/swiper-bundle.min.js — без CDN,
// поэтому страница работает с диска и без интернета.
//
// Если в системе включено «уменьшение движения», карусель не крутится сама
// и переключается мгновенно — так безопаснее для вестибулярного аппарата.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const gallerySlider = new Swiper('.gallery-slider', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 0,
  speed: reduceMotion ? 0 : 500,
  autoplay: reduceMotion
    ? false
    : {
        delay: 2000,
        disableOnInteraction: false,
      },
  pagination: {
    el: '.gallery-slider__pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.gallery-slider__button-next',
    prevEl: '.gallery-slider__button-prev',
  },
});

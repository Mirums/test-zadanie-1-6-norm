import Swiper, { Pagination } from 'swiper';

export function initSlider() {
  if (window.innerWidth < 768) {
    new Swiper('.swiper', {
      modules: [Pagination],
      loop: true,
      spaceBetween: 16,
      slidesPerView: 'auto',
      pagination: { 
        el: '.swiper-pagination', 
        clickable: true 
      },
    });
  }
}
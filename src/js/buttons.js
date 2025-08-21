export function initButtons() {
  const buttonsCarousel = document.querySelectorAll('.button__carousel-item');
  const liCarousel = document.querySelectorAll('.main__carousel-item');
  const buttonReadMoreBrands = document.querySelector('#read-more-brands');
  const buttonReadMoreDevices = document.querySelector('#read-more-devices');
  const swiperBrands = document.querySelector('.brands__slider');
  const swiperDevices = document.querySelector('.devices__swiper');
  const openMenu = document.querySelector('#menu-button');
  const menu = document.querySelector('.nav');
  const closeMenu = document.querySelector('#button-close');
  const overlay = document.querySelector('.overlay');
  const feedback = document.querySelector('.feedback');
  const openFeedback = document.querySelectorAll('.button--message');
  const closeFeedback = document.querySelector('.button--close');
  const orderCall = document.querySelector('.order-call');
  const openPhonecall = document.querySelectorAll('.button--phonecall');
  const closePhonecall = document.querySelector('.order-call__button--close');
  
  openPhonecall.forEach((openPhonecall, index) => {
    openPhonecall.addEventListener("click", function() {
      orderCall.classList.add('active');
      overlay.classList.add('active');
      overlay.classList.add('tabletMore');
    })
  });
  closePhonecall.addEventListener('click', function() {
    orderCall.classList.remove('active');
    overlay.classList.remove('active');
  });
  overlay.addEventListener('click', function(){
    orderCall.classList.remove('active');
    overlay.classList.remove('active');
  });

  openFeedback.forEach((openFeedback, index) => {
    openFeedback.addEventListener("click", function() {
      feedback.classList.add('active');
      overlay.classList.add('active');
    })
  });
  closeFeedback.addEventListener('click', function() {
    feedback.classList.remove('active');
    overlay.classList.remove('active');
  });
  overlay.addEventListener('click', function(){
    feedback.classList.remove('active');
    overlay.classList.remove('active');
  });

  function openNav() {
    menu.classList.add('active');
    overlay.classList.add('active');
  }

  function closeNav() {
    menu.classList.remove('active');
    overlay.classList.remove('active');
  }

  openMenu.addEventListener('click', openNav);
  closeMenu.addEventListener('click', closeNav);
  overlay.addEventListener('click', closeNav);

  buttonsCarousel.forEach((buttonsCarousel, index) => {
    buttonsCarousel.addEventListener('click', function () {
      liCarousel.forEach(li => li.classList.remove('main__carousel-item--selected'));
      liCarousel[index].classList.add('main__carousel-item--selected');
    });
  });

  buttonReadMoreBrands.addEventListener('click', function() {
    swiperBrands.classList.toggle('swiper-expanded');
    buttonReadMoreBrands.classList.toggle('active');
    if (swiperBrands.classList.contains('swiper-expanded')) {
      buttonReadMoreBrands.textContent = 'Скрыть';
    } else {
      buttonReadMoreBrands.textContent = 'Читать далее';
    }
  });

  buttonReadMoreDevices.addEventListener('click', function() {
    swiperDevices.classList.toggle('swiper-expanded');
    buttonReadMoreDevices.classList.toggle('active');
    if (swiperDevices.classList.contains('swiper-expanded')) {
      buttonReadMoreDevices.textContent = 'Скрыть';
    } else {
      buttonReadMoreDevices.textContent = 'Читать далее';
    }
  });

  const buttonReadMoreText = document.querySelector('#read-more-p');
  const textBlock = document.querySelector('.read-more__text');
  if (buttonReadMoreText && textBlock) {
    buttonReadMoreText.addEventListener('click', () => {
      textBlock.classList.toggle('expanded');
      buttonReadMoreText.textContent = textBlock.classList.contains('expanded') 
        ? 'Свернуть' 
        : 'Читать далее';
    });
  }
}

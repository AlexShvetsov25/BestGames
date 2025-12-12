// burger.js
document.addEventListener('DOMContentLoaded', function() {
  const burger = document.querySelector('.burger');
  const header = document.querySelector('.header');
  
  if (burger) {
    burger.addEventListener('click', function() {
      // Переключение класса для бургера
      burger.classList.toggle('burger--active');
      
      // Переключение класса для меню
      header.classList.toggle('header--mobile-open');
      
      // Блокировка скролла при открытом меню
      document.body.classList.toggle('no-scroll');
    });
  }
  
  // Закрытие меню при клике на ссылку (для мобильной версии)
  const mobileLinks = document.querySelectorAll('.mobile-nav .nav__link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('burger--active');
      header.classList.remove('header--mobile-open');
      document.body.classList.remove('no-scroll');
    });
  });
});
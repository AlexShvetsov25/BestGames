// slider.js - исправленная версия с плавной анимацией
document.addEventListener('DOMContentLoaded', function() {
  console.log('Slider script loading...');
  
  // Элементы слайдера
  const sliderTrack = document.querySelector('.slider__track');
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  
  if (!sliderTrack || slides.length === 0) {
    console.error('Элементы слайдера не найдены!');
    return;
  }
  
  console.log('Найдено слайдов:', slides.length);
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  let slideInterval;
  let isTransitioning = false; // Флаг для предотвращения конфликтов
  
  // Функция переключения слайда
  function goToSlide(index, instant = false) {
    // Если уже происходит анимация - игнорируем
    if (isTransitioning) return;
    
    // Ограничиваем индекс
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    
    // Обновляем текущий слайд
    currentSlide = index;
    
    // Если нужно мгновенное переключение (для инициализации)
    if (instant) {
      sliderTrack.style.transition = 'none';
      sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      // Принудительно вызываем рефлоу
      sliderTrack.offsetHeight; // Это триггерит рефлоу
    }
    
    // Анимируем переход
    setTimeout(() => {
      isTransitioning = true;
      sliderTrack.style.transition = 'transform 0.6s ease-in-out';
      sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      // Обновляем индикаторы
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentSlide);
      });
      
      // Обновляем слайды
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
      });
      
      // Сбрасываем флаг после завершения анимации
      setTimeout(() => {
        isTransitioning = false;
        sliderTrack.style.transition = 'transform 0.6s ease-in-out';
      }, 600);
    }, instant ? 0 : 10);
  }
  
  // Следующий слайд
  function nextSlide() {
    if (isTransitioning) return;
    goToSlide((currentSlide + 1) % totalSlides);
  }
  
  // Предыдущий слайд
  function prevSlide() {
    if (isTransitioning) return;
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }
  
  // Обработчики для индикаторов
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      if (isTransitioning || index === currentSlide) return;
      resetAutoSlide();
      goToSlide(index);
    });
  });
  
  // Автопрокрутка
  function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => {
      if (!isTransitioning) {
        nextSlide();
      }
    }, 5000); // Интервал 5 секунд
  }
  
  function stopAutoSlide() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }
  
  function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }
  
  // Пауза при наведении
  const slider = document.querySelector('.slider');
  if (slider) {
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);
    
    // Добавляем свайп для мобильных (опционально)
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });
    
    slider.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });
    
    function handleSwipe() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          // Свайп влево - следующий слайд
          nextSlide();
        } else {
          // Свайп вправо - предыдущий слайд
          prevSlide();
        }
        resetAutoSlide();
      }
    }
  }
  
  // Инициализация
  function initSlider() {
    // Сначала устанавливаем все слайды в правильное положение
    sliderTrack.style.transition = 'none';
    sliderTrack.style.transform = 'translateX(0%)';
    
    // Обновляем активные классы
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === 0);
    });
    
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === 0);
    });
    
    // Даем время на рендеринг
    setTimeout(() => {
      goToSlide(0, true);
      startAutoSlide();
    }, 100);
  }
  
  // Запускаем инициализацию
  initSlider();
  
  console.log('Слайдер успешно инициализирован');
  
  // Экспортируем функции для отладки (опционально)
  window.slider = {
    nextSlide,
    prevSlide,
    goToSlide: (index) => goToSlide(index),
    currentSlide: () => currentSlide
  };
});
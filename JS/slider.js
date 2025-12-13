document.addEventListener('DOMContentLoaded', function() {
  console.log('Slider script loading...');
  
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
  let isTransitioning = false;
  
  function goToSlide(index, instant = false) {
    if (isTransitioning) return;
    
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    
    currentSlide = index;
    
    if (instant) {
      sliderTrack.style.transition = 'none';
      sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      sliderTrack.offsetHeight;
    }
    
    setTimeout(() => {
      isTransitioning = true;
      sliderTrack.style.transition = 'transform 0.6s ease-in-out';
      sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentSlide);
      });
      
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
      });
      
      setTimeout(() => {
        isTransitioning = false;
        sliderTrack.style.transition = 'transform 0.6s ease-in-out';
      }, 600);
    }, instant ? 0 : 10);
  }
  
  function nextSlide() {
    if (isTransitioning) return;
    goToSlide((currentSlide + 1) % totalSlides);
  }
  
  function prevSlide() {
    if (isTransitioning) return;
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }
  
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      if (isTransitioning || index === currentSlide) return;
      resetAutoSlide();
      goToSlide(index);
    });
  });
  
  function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => {
      if (!isTransitioning) {
        nextSlide();
      }
    }, 5000);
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
  
  const slider = document.querySelector('.slider');
  if (slider) {
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);
    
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
          nextSlide();
        } else {
          prevSlide();
        }
        resetAutoSlide();
      }
    }
  }
  
  function initSlider() {
    sliderTrack.style.transition = 'none';
    sliderTrack.style.transform = 'translateX(0%)';
    
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === 0);
    });
    
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === 0);
    });
    
    setTimeout(() => {
      goToSlide(0, true);
      startAutoSlide();
    }, 100);
  }
  
  initSlider();
  
  console.log('Слайдер успешно инициализирован');
  
  window.slider = {
    nextSlide,
    prevSlide,
    goToSlide: (index) => goToSlide(index),
    currentSlide: () => currentSlide
  };
});
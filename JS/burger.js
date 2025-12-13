document.addEventListener('DOMContentLoaded', function() {
  const burger = document.querySelector('.burger');
  const mobileNav = document.querySelector('.mobile-nav');
  
  if (burger && mobileNav) {
    burger.addEventListener('click', function() {

      burger.classList.toggle('burger--active');
      
      mobileNav.classList.toggle('mobile-nav--active');
      
      document.body.classList.toggle('no-scroll');
    });
    
    const mobileLinks = mobileNav.querySelectorAll('.nav__link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('burger--active');
        mobileNav.classList.remove('mobile-nav--active');
        document.body.classList.remove('no-scroll');
      });
    });
    
    document.addEventListener('click', function(event) {
      if (!burger.contains(event.target) && !mobileNav.contains(event.target)) {
        burger.classList.remove('burger--active');
        mobileNav.classList.remove('mobile-nav--active');
        document.body.classList.remove('no-scroll');
      }
    });
  }
  
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      if (burger) burger.classList.remove('burger--active');
      if (mobileNav) mobileNav.classList.remove('mobile-nav--active');
      document.body.classList.remove('no-scroll');
    }
  });
});
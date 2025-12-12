document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.theme-toggle');
  const html = document.documentElement;
  
  // Проверяем сохраненную тему
  const theme = localStorage.getItem('theme') || 'dark';
  html.className = theme + '-theme';
  
  // Клик по кнопке
  toggle.addEventListener('click', function() {
    const isDark = html.classList.contains('dark-theme');
    
    if (isDark) {
      html.className = 'light-theme';
      localStorage.setItem('theme', 'light');
    } else {
      html.className = 'dark-theme';
      localStorage.setItem('theme', 'dark');
    }
  });
});
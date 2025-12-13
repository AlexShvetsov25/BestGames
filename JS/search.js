// search-simple.js
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('genre-search');
  const autocompleteList = document.getElementById('autocomplete-list');
  
  const genres = [
    "Шутер", "RPG", "Экшен", "Стратегия", "Симулятор",
    "Приключения", "Спорт", "Гонки", "Хоррор", "MOBA",
    "Баттл-рояль", "Платформер", "Открытый мир", "Инди"
  ];
  
  searchInput.addEventListener('input', function() {
    const value = this.value.toLowerCase();
    autocompleteList.innerHTML = '';
    
    if (value.length > 0) {
      const matches = genres.filter(genre => 
        genre.toLowerCase().includes(value)
      );
      
      if (matches.length > 0) {
        matches.forEach(genre => {
          const item = document.createElement('div');
          item.className = 'autocomplete-item';
          item.textContent = genre;
          item.addEventListener('click', () => {
            searchInput.value = genre;
            autocompleteList.innerHTML = '';
          });
          autocompleteList.appendChild(item);
        });
        autocompleteList.classList.add('active');
      } else {
        autocompleteList.classList.remove('active');
      }
    } else {
      autocompleteList.classList.remove('active');
    }
  });
  
  // Закрытие при клике вне
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !autocompleteList.contains(e.target)) {
      autocompleteList.classList.remove('active');
    }
  });
});
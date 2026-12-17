const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const toggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('portfolio-theme');
if (saved === 'light') document.body.classList.add('light');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
});

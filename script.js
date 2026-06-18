/* ===== A-FIT — общий скрипт ===== */
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Форма записи
var f = document.getElementById('signup');
if (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.parentElement.innerHTML = '<p class="form-thanks">Спасибо! Мы перезвоним и запишем тебя на тренировку.</p>';
  });
}

// Анимации появления при скролле
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  var els = document.querySelectorAll('.section-head, .value, .dir-card, .tr-card, .price-card, .rev, .stat, .detail-grid, .side-card, .features, .about p');
  els.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

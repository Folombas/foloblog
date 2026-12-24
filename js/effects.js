document.addEventListener('DOMContentLoaded', () => {
  // 1. Появление карточек при скролле
  const cards = document.querySelectorAll('.service-block, .blog-box, .card, .team-box, .feature-box, .col-lg-4, .col-md-4');
  cards.forEach(card => card.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));

  // 2. 3D-наклон карточек
  cards.forEach(card => card.classList.add('tilt'));

  // 3. Прогресс-бар чтения
  const progressBar = document.createElement('div');
  progressBar.id = 'reading-progress';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  });

  // 4. Анимированный градиент для hero-секции (если найдена)
  const hero = document.querySelector('.hero, .banner, .slider-bg');
  if (hero) hero.classList.add('hero-gradient');
});

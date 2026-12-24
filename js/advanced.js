document.addEventListener('DOMContentLoaded', () => {
  // 1. Spotlight на карточках (только для устройств с мышью)
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const cards = document.querySelectorAll('.card, .blog-box, .service-block, .team-box, .feature-box');

  cards.forEach(card => card.classList.add('spotlight-card'));

  if (finePointer) {
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  // 2. Кнопка «Наверх»
  const topBtn = document.createElement('button');
  topBtn.id = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Наверх');
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);

  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('visible', window.scrollY > 350);
  }, { passive: true });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. Лайтбокс для картинок
  const imgs = document.querySelectorAll('.blog-box img, .service-block img, article img, .post-content img');
  if (!imgs.length) return;

  const box = document.createElement('div');
  box.className = 'folo-lightbox';
  box.innerHTML = '<button class="folo-lightbox-close" aria-label="Закрыть">✕</button><img alt="">';
  document.body.appendChild(box);

  const boxImg = box.querySelector('img');
  const closeBtn = box.querySelector('.folo-lightbox-close');

  function closeBox() {
    box.classList.remove('open');
    boxImg.src = '';
  }

  imgs.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      boxImg.src = img.currentSrc || img.src;
      boxImg.alt = img.alt || '';
      box.classList.add('open');
    });
  });

  closeBtn.addEventListener('click', closeBox);
  box.addEventListener('click', (e) => {
    if (e.target === box) closeBox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBox();
  });
});

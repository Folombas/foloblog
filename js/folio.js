document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header, .site-header, .navbar');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const targets = document.querySelectorAll('main section, article, .card, .blog-box, .service-block, .feature-box, .grid > a, .grid > div');
  if (!targets.length) return;

  targets.forEach(el => el.classList.add('folio-reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('folio-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.classList.add('folio-in'));
  }
});

// ─── Render gallery switcher ───
function switchRender(imgId, thumbEl) {
  // Hide all images
  document.querySelectorAll('.render-img').forEach(img => img.classList.remove('active'));
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));

  // Show selected
  const target = document.getElementById(imgId);
  if (target) target.classList.add('active');
  if (thumbEl) thumbEl.classList.add('active');
}

// ─── Scroll-based entrance animations ───
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Animate on load
document.addEventListener('DOMContentLoaded', () => {
  const animatable = document.querySelectorAll(
    '.overview-card, .zone-card, .spec-table-wrapper, .highlight-item, .render-main, .render-thumbnails, .layout-image-container'
  );

  animatable.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity .5s ease ${i * 0.06}s, transform .5s ease ${i * 0.06}s`;
    observer.observe(el);
  });
});

// Add visible class to trigger animation
const styleEl = document.createElement('style');
styleEl.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(styleEl);

// ─── Smooth nav active state ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? '#ffffff'
      : 'rgba(255,255,255,.65)';
  });
}, { passive: true });

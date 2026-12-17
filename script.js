const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = document.querySelector('.orbit-stage');
if (!reduceMotion && stage) {
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform = `rotateX(${y * -5}deg) rotateY(${x * 7}deg)`;
  });
  stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
}
const ticker = document.querySelector('.ticker-track');
let lastScroll = window.scrollY;
let tickerShift = 0;
window.addEventListener('scroll', () => {
  if (!ticker || reduceMotion) return;
  tickerShift -= (window.scrollY - lastScroll) * 0.35;
  ticker.style.transform = `translateX(${tickerShift}px)`;
  lastScroll = window.scrollY;
}, { passive: true });
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) entry.target.classList.add('is-visible');
}), { threshold: 0.12 });
document.querySelectorAll('.project-feature, .timeline-row, .facts').forEach((el) => observer.observe(el));

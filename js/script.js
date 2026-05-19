// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// Typing effect
const phrases = [
  'Aspiring Data Analyst',
  'Python • SQL • Power BI',
  'Turning Data into Decisions',
  'Lifelong Learner'
];
const typedEl = document.querySelector('.typed');
let pi = 0, ci = 0, deleting = false;
function type() {
  const current = phrases[pi];
  typedEl.textContent = current.substring(0, ci);
  if (!deleting && ci < current.length) { ci++; setTimeout(type, 90); }
  else if (deleting && ci > 0) { ci--; setTimeout(type, 45); }
  else { deleting = !deleting; if (!deleting) pi = (pi + 1) % phrases.length; setTimeout(type, 1200); }
}
type();

// Skill bar animation on scroll
const bars = document.querySelectorAll('.bar span');
const animateBars = () => {
  bars.forEach(b => {
    const rect = b.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      const w = b.style.width;
      b.style.width = '0'; requestAnimationFrame(() => b.style.width = w);
    }
  });
};
// trigger once via IntersectionObserver
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateBars(); io.disconnect(); } });
});
io.observe(document.getElementById('skills'));

// Contact form (demo only)
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form?.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.email || !data.message) {
    status.textContent = 'Please fill all fields.';
    status.style.color = 'var(--accent)';
    return;
  }
  status.textContent = `Thanks ${data.name}! Your message has been received.`;
  status.style.color = 'var(--primary-2)';
  form.reset();
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.project-card, .skill-card, .stat');
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  revealIO.observe(el);
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Update the top reading progress indicator.
const progressBar = document.getElementById('scrollProgress');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Highlight the navigation link for the current section.
const sections = document.querySelectorAll('main section[id]');
const dockLinks = document.querySelectorAll('.dock-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll('a').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
    dockLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

document.getElementById('year').textContent = new Date().getFullYear();

/* =========================
   DARK / LIGHT MODE TOGGLE
========================= */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const dockThemeToggle = document.getElementById("dockThemeToggle");
const dockThemeIcon = document.getElementById("dockThemeIcon");
const themeButtons = [themeToggle, dockThemeToggle].filter(Boolean);

function syncThemeIcons(isLight) {
  if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☀";
  if (dockThemeIcon) dockThemeIcon.textContent = isLight ? "☾" : "☼";
}

syncThemeIcons(document.body.classList.contains('light-mode'));
themeButtons.forEach(button => {
  button.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-mode");
    syncThemeIcons(isLight);
  });
});

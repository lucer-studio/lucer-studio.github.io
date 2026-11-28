// Nome del prodotto mostrato nel sito (l'app si chiama ormai Lucer Wallpaper).
const PRODUCT_NAME = 'Lucer Wallpaper';

document.querySelectorAll('[data-product-name]').forEach((element) => {
  element.textContent = PRODUCT_NAME;
});

// Schermata d'apertura: si dissolve da sola (animazione CSS) oppure al primo
// clic/tasto. Finché è visibile la pagina non scorre.
const splash = document.querySelector('#splash');
const splashTimers = [];

function finishSplash(skip) {
  document.body.classList.remove('is-loading');
  if (!splash) return;
  if (skip) splash.classList.add('is-skipped');
  splashTimers.forEach((timer) => clearTimeout(timer));
  window.setTimeout(() => splash.remove(), skip ? 400 : 0);
}

if (splash) {
  document.body.classList.add('is-loading');
  splash.addEventListener('click', () => finishSplash(true));
  document.addEventListener('keydown', () => finishSplash(true), { once: true });
  // La dissolvenza CSS parte a 2,7 s e dura 0,7 s: qui si toglie il blocco.
  splashTimers.push(window.setTimeout(() => finishSplash(false), 3400));
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Apri menu' : 'Chiudi menu');
  navigation?.classList.toggle('is-open', !expanded);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Apri menu');
  });
});

const modal = document.querySelector('#project-modal');
const openProjectButton = document.querySelector('[data-open-project]');
const closeModalItems = document.querySelectorAll('[data-close-modal]');
const closeModalButton = document.querySelector('.modal-close');
let previouslyFocused = null;

function openProjectModal() {
  if (!modal) return;
  previouslyFocused = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeModalButton?.focus();
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  previouslyFocused?.focus();
}

openProjectButton?.addEventListener('click', openProjectModal);
closeModalItems.forEach((item) => item.addEventListener('click', closeProjectModal));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeProjectModal();
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });
  revealItems.forEach((element) => observer.observe(element));
} else {
  revealItems.forEach((element) => element.classList.add('is-visible'));
}

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

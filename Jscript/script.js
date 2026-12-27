const navLinks = [...document.querySelectorAll('.main-nav a')];

const sections = [...document.querySelectorAll('main section[id]')];
const eventAlert = document.querySelector('.event-alert');
const eventStatus = document.querySelector('#home-event-status');
function updateEventAlert() {
  if (!eventAlert || !eventStatus || !window.EventCalendar) return;
  const { phase } = window.EventCalendar.getCalendarState();
  eventAlert.dataset.phase = phase;
  eventStatus.textContent = {
    upcoming: 'Upcoming event',
    active: 'Prayer programme live',
    finished: 'Past event'
  }[phase];
}
updateEventAlert();
window.setInterval(updateEventAlert, 60000);
document.addEventListener('visibilitychange', updateEventAlert);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${entry.target.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-30% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const slides = [...document.querySelectorAll('.hero-slide')];
const slideButtons = [...document.querySelectorAll('[data-slide]')];
const pagination = document.querySelector('.hero-pagination');
const hero = document.querySelector('.hero');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentSlide = 0;
let sliderTimer = null;
let controlsHovered = false;
let requestNumber = 0;

async function showSlide(index) {
  const next = (index + slides.length) % slides.length;
  const request = ++requestNumber;
  if (next === currentSlide) return;

  // Keep the current photo visible until the next one is ready.
  try {
    await slides[next].querySelector('img').decode();
  } catch {
    return;
  }
  if (request !== requestNumber) return;

  slides.forEach((slide) => slide.classList.remove('previous', 'entering'));
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].classList.add('previous');
  currentSlide = next;
  slides[currentSlide].classList.add('active', 'entering');
  pagination.style.setProperty('--slide-offset', `${currentSlide * 26}px`);
  slideButtons.forEach((button, position) => {
    const active = position === currentSlide;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

slides.forEach((slide) => slide.addEventListener('animationend', () => {
  if (!slide.classList.contains('active')) return;
  slide.classList.remove('entering');
  slides.forEach((item) => item.classList.remove('previous'));
}));

function scheduleSlide() {
  window.clearTimeout(sliderTimer);
  sliderTimer = null;
  if (motionPreference.matches || document.hidden || controlsHovered || hero.contains(document.activeElement)) return;
  sliderTimer = window.setTimeout(async () => {
    await showSlide(currentSlide + 1);
    scheduleSlide();
  }, 6500);
}

slideButtons.forEach((button) => button.addEventListener('click', async () => {
  window.clearTimeout(sliderTimer);
  await showSlide(Number(button.dataset.slide));
  scheduleSlide();
}));
pagination.addEventListener('mouseenter', () => { controlsHovered = true; scheduleSlide(); });
pagination.addEventListener('mouseleave', () => { controlsHovered = false; scheduleSlide(); });
hero.addEventListener('focusin', scheduleSlide);
hero.addEventListener('focusout', () => window.setTimeout(scheduleSlide, 0));
document.addEventListener('visibilitychange', scheduleSlide);
motionPreference.addEventListener('change', scheduleSlide);
scheduleSlide();

const contactForm = document.querySelector('#contact-form');
const contactNext = document.querySelector('#contact-next');
const formNote = document.querySelector('#form-note');
const originalFormNote = formNote.textContent;
if (location.protocol === 'https:' || location.protocol === 'http:') {
  contactNext.value = new URL('pages/contact-success.html', location.href).href;
  contactNext.disabled = false;
}
contactForm.addEventListener('submit', () => {
  formNote.textContent = 'Sending your message…';
});
window.addEventListener('pageshow', () => { formNote.textContent = originalFormNote; });

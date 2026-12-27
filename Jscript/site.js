const siteHeader = document.querySelector('.site-header');
const onGalleryPage = document.body.dataset.page === 'gallery';
const onEventPage = document.body.dataset.page === 'event';
const onCollegePage = document.body.dataset.page === 'college';
const onHomePage = document.body.dataset.page === 'home';
const siteSections = [
  ['Home', 'home'], ['About', 'about'], ['Service', 'service'], ['Media', 'media'], ['Contact', 'contact']
];
const rootPath = onHomePage ? '' : '../';
const sectionLink = (id) => `${onHomePage ? '' : '../index.html'}#${id}`;

siteHeader.innerHTML = `
  <div class="header-inner">
    <a class="brand" href="${sectionLink('home')}" aria-label="CTFEC home">
      <span class="brand-mark"><img src="${rootPath}assets/church-logo.png" alt=""></span><span>CTFEC</span>
    </a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
    <nav class="main-nav" id="main-nav" aria-label="Main navigation">
      ${siteSections.map(([label, id]) => `<a href="${sectionLink(id)}"${onGalleryPage && id === 'media' ? ' class="active" aria-current="location"' : ''}>${label}</a>`).join('')}
      <a href="${rootPath}pages/event.html"${onEventPage ? ' class="active" aria-current="page"' : ''}>Event</a>
      <a href="${rootPath}pages/college.html"${onCollegePage ? ' class="active" aria-current="page"' : ''}>Bible College</a>
    </nav>
  </div>`;

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}

menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('open', opening);
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.querySelectorAll('#year').forEach((element) => { element.textContent = new Date().getFullYear(); });

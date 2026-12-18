const root = document.documentElement;
const themeButton = document.querySelector('#theme');

function updateThemeLabel() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeButton.title = 'Switch to ' + next + ' theme';
  themeButton.setAttribute('aria-label', themeButton.title);
}
updateThemeLabel();

themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  updateThemeLabel();
  try { localStorage.setItem('theme', theme); } catch {}
});

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  const current = atEnd ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= window.innerHeight * .38);
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
markSection();
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('resize', markSection);

for (const trigger of document.querySelectorAll('[data-detail]')) {
  const dialog = document.getElementById(trigger.dataset.detail);
  const close = document.createElement('button');
  close.className = 'close';
  close.setAttribute('aria-label', 'Close project');
  close.textContent = '×';
  dialog.prepend(close);
  trigger.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

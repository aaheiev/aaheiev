import 'bootstrap/js/dist/collapse.js';

const nav = document.querySelector<HTMLElement>('#mainNav')!;
const toggle = nav.querySelector<HTMLButtonElement>('.navbar-toggler')!;
const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('.nav-link'));
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
nav.addEventListener('click', event => {
  if (event.target instanceof Element && event.target.closest('a') &&
      toggle.getAttribute('aria-expanded') === 'true') toggle.click();
});

let current = -1;

function updateNav() {
  nav.classList.toggle('scrolled', window.scrollY > 0);
  if (!sections[0]) return;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const navBottom = nav.offsetHeight + 4;
  let active = 0;
  sections.forEach((section, index) => {
    if (section && (atEnd || section.getBoundingClientRect().top <= navBottom)) active = index;
  });
  if (active === current) return;
  current = active;
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
window.addEventListener('load', updateNav);
updateNav();

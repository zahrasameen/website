'use strict';
const email = 'zahrasamen@gmail.com';
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
function closeMenu(returnFocus = false) {
  menu.setAttribute('aria-expanded', 'false');
  nav.removeAttribute('data-open');
  if (returnFocus) menu.focus();
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  if (open) closeMenu();
  else { menu.setAttribute('aria-expanded', 'true'); nav.setAttribute('data-open', ''); }
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
const desktop = window.matchMedia('(min-width: 961px)');
desktop.addEventListener('change', () => closeMenu());
const sections = [...document.querySelectorAll('main > section[id]')];
const navLinks = [...nav.querySelectorAll('a')];
let queued = false;
function updateActiveSection() {
  const threshold = window.innerHeight * .34;
  let current = sections[0].id;
  for (const section of sections) { if (section.getBoundingClientRect().top <= threshold) current = section.id; }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) current = 'contact';
  navLinks.forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  queued = false;
}
window.addEventListener('scroll', () => {
  if (!queued) { queued = true; requestAnimationFrame(updateActiveSection); }
}, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();
document.querySelectorAll('[data-topic]').forEach(link => link.addEventListener('click', () => {
  document.getElementById('topic').value = link.dataset.topic;
}));
document.querySelector('.copy-email').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Please select and copy the email address above.';
  }
});
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const topic = document.getElementById('topic').value;
  const message = document.getElementById('message').value.trim();
  const body = 'Hi Zahra,\n\n' + (message || 'I’d like to talk about ' + topic.toLowerCase() + '.') + '\n\n';
  const draft = 'mailto:' + email + '?subject=' + encodeURIComponent('Let’s connect — ' + topic) + '&body=' + encodeURIComponent(body);
  const status = document.getElementById('draft-status');
  status.textContent = 'If your email app doesn’t open, you can copy the email address and message instead.';
  window.location.href = draft;
});
document.getElementById('year').textContent = new Date().getFullYear();

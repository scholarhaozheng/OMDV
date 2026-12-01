'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-nav');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const tabs = Array.from(document.querySelectorAll('[data-layer]'));
const tabLayout = window.matchMedia('(max-width: 800px)');
function updateTabOrientation() {
  document.querySelector('.evidence-tabs').setAttribute('aria-orientation', tabLayout.matches ? 'horizontal' : 'vertical');
}
tabLayout.addEventListener('change', updateTabOrientation);
updateTabOrientation();
function selectTab(tab) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    let target;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = tabs[(index + 1) % tabs.length];
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = tabs[(index + tabs.length - 1) % tabs.length];
    if (event.key === 'Home') target = tabs[0];
    if (event.key === 'End') target = tabs[tabs.length - 1];
    if (target) { event.preventDefault(); selectTab(target); target.focus(); }
  });
});

const denominator = 11422;
const scopes = {
  network: { static: 2883, realtime: 433, description: 'Main scope: static GTFS files downloaded during the study.' },
  all: { static: 2959, realtime: 505, description: 'Broader scope: downloaded files together with previously retained files.' }
};
const scopeButtons = Array.from(document.querySelectorAll('[data-scope]'));
scopeButtons.forEach(button => button.addEventListener('click', () => {
  const selected = scopes[button.dataset.scope];
  scopeButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  ['static', 'realtime'].forEach(layer => {
    const value = selected[layer];
    document.getElementById(`${layer}-count`).textContent = value.toLocaleString('en-US');
    document.getElementById(`${layer}-share`).textContent = `${(value / denominator * 100).toFixed(2)}%`;
    document.getElementById(`${layer}-bar`).style.width = `${value / denominator * 100}%`;
  });
  document.getElementById('scope-description').textContent = selected.description;
  document.getElementById('scope-status').textContent = `${button.textContent}: ${selected.static.toLocaleString('en-US')} cities with static coordinate evidence; ${selected.realtime} cities with parsed realtime evidence. Catalogue discovery remains 439.`;
}));

let scrollPending = false;
function updateReadingProgress() {
  const extent = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('reading-progress').style.width = `${extent > 0 ? Math.min(100, Math.max(0, window.scrollY / extent * 100)) : 0}%`;
  scrollPending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollPending) { scrollPending = true; window.requestAnimationFrame(updateReadingProgress); }
}, { passive: true });
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();

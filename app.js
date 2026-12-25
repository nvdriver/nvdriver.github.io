'use strict';

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu.hidden = false;
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menu) {
    menu.setAttribute('aria-expanded', 'false');
  }
});

// Each line runs through the cooler at a slightly different angle.
const wave = document.querySelector('#wave');
for (let i = 0; i < 50; i++) {
  const line = document.createElementNS(wave.namespaceURI, 'path');
  line.setAttribute('d', `M0 ${788 - i * 5} C430 ${668 + i * 4} 435 ${244 - i * 5} 720 ${335 + i * 5} S1030 ${125 + i * 8} 1200 ${25 + i * 12}`);
  line.setAttribute('stroke', '#76b900');
  line.setAttribute('opacity', .16 + .48 * (1 - i / 50) ** 2);
  wave.append(line);
}

document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Select and copy by hand';
  }
  setTimeout(() => { button.textContent = 'Copy'; }, 1800);
}));

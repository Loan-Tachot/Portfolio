// Barre de progression de quête liée au défilement
const bar = document.getElementById('progress');
const updateBar = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
};
addEventListener('scroll', updateBar, { passive: true });
addEventListener('resize', updateBar);
updateBar();

// Menu mobile (bouton « Carte »)
const btn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
};
btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.matches('a')) setMenu(false); });
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
});

// Lien de navigation actif selon la section visible
const links = [...nav.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => {
          const on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('on', on);
          on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
}

// Année du pied de page
document.getElementById('year').textContent = new Date().getFullYear();

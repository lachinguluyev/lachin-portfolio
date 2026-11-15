/* ─────────────────────────────────────────────────────────
   WORKS GRID  (index.html)
───────────────────────────────────────────────────────── */
let activeWorksFilter = 'all';

// When navigating from another page via index.html?filter=X, pick it up immediately
(function () {
  const p = new URLSearchParams(window.location.search).get('filter');
  if (p) activeWorksFilter = p;
})();

function buildWorks() {
  const grid = document.getElementById('worksGrid');
  if (!grid || typeof projects === 'undefined') return;

  grid.innerHTML = '';

  const visible = activeWorksFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeWorksFilter || (p.alsoIn || []).includes(activeWorksFilter));

  visible.forEach(project => {
    const a = document.createElement('a');
    a.href      = project.id + '.html';
    a.className = 'work-card';
    const cardMedia = project.coverVideo
      ? `<video src="${project.coverVideo}" autoplay loop muted playsinline aria-label="${project.title} — ${project.category} visualization by Lachin Guluyev"></video>`
      : `<img src="${project.cover}" alt="${project.title} — ${project.category} visualization by Lachin Guluyev" loading="lazy">`;
    a.innerHTML = `
      <div class="work-card-img">
        ${cardMedia}
      </div>
      <div class="work-card-info">
        <span class="work-card-title">${project.title}</span>
      </div>
    `;
    grid.appendChild(a);
  });
}

const worksNavItem = document.getElementById('worksNavItem');
const worksNavBtn  = document.getElementById('worksNavBtn');
const worksSubMenu = document.getElementById('worksSubMenu');

if (worksNavBtn && worksSubMenu) {
  worksNavBtn.addEventListener('click', e => {
    e.preventDefault();
    worksNavItem.classList.toggle('sub-open');
  });

  // Sync active link on load (covers index?filter=X arrival)
  const _initLink = worksSubMenu.querySelector(`a[data-filter="${activeWorksFilter}"]`);
  if (_initLink) {
    worksSubMenu.querySelectorAll('a').forEach(x => x.classList.remove('sub-active'));
    _initLink.classList.add('sub-active');
  }

  worksSubMenu.querySelectorAll('a[data-filter]').forEach(a => {
    a.addEventListener('click', e => {
      const grid = document.getElementById('worksGrid');
      if (grid) {
        // On index page: filter in place
        e.preventDefault();
        activeWorksFilter = a.dataset.filter;
        worksSubMenu.querySelectorAll('a').forEach(x => x.classList.remove('sub-active'));
        a.classList.add('sub-active');
        worksNavItem.classList.remove('sub-open');
        closeMobileNav();
        buildWorks();
      }
      // On other pages: navigate via href (e.g. index.html?filter=interiors)
    });
  });

  document.addEventListener('click', e => {
    if (worksNavItem && !worksNavItem.contains(e.target)) {
      worksNavItem.classList.remove('sub-open');
    }
  });
}

/* ─────────────────────────────────────────────────────────
   MOBILE NAV
───────────────────────────────────────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
const toggleTxt = navToggle?.querySelector('.toggle-text');
const headerEl  = document.querySelector('.header');

function closeMobileNav() {
  navLinks.classList.remove('open');
  if (headerEl) headerEl.classList.remove('nav-open');
  if (toggleTxt) toggleTxt.textContent = t('nav.menu');
  document.body.style.overflow = '';
}

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    if (headerEl) headerEl.classList.toggle('nav-open', open);
    if (toggleTxt) toggleTxt.textContent = open ? t('nav.close') : t('nav.menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
}

/* ─────────────────────────────────────────────────────────
   THEME TOGGLE
───────────────────────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const savedTheme  = localStorage.getItem('theme') || 'dark';

document.documentElement.setAttribute('data-theme', savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

/* ─────────────────────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────────────────────── */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot  = document.createElement('div'); dot.className  = 'c-dot';
  const ring = document.createElement('div'); ring.className = 'c-ring';
  document.body.append(dot, ring);

  let mx = -100, my = -100, rx = -100, ry = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function lagRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lagRing);
  })();

  document.querySelectorAll('a, button, .work-card, .project-photo, .rta-card, .award-thumb, .map-tab').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = ''; ring.style.opacity = ''; });
}

/* ─────────────────────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────────────────────── */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ─────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────── */
buildWorks();

/* ─────────────────────────────────────────────────────────
   VIEW-ONLY MEDIA
   Blocks the save/copy routes a visitor has on the images:
   right-click menu, drag-to-desktop and text selection over them.
   Delegated on document so it also covers the grid, the project
   photos and the lightbox, which are all built at runtime.
───────────────────────────────────────────────────────── */
const MEDIA_ZONES = [
  '.work-card', '.project-photo', '.project-hero', '.project-photos',
  '.lightbox', '.about-photo-wrap', '.award-thumb', '.rta-card',
  '.toolkit-logos', '.project-side-media', '.svc-row-media', '.rta-tours-row',
].join(', ');

document.addEventListener('contextmenu', e => {
  if (e.target.closest(MEDIA_ZONES)) e.preventDefault();
});

document.addEventListener('dragstart', e => e.preventDefault());

document.addEventListener('selectstart', e => {
  if (e.target.closest(MEDIA_ZONES)) e.preventDefault();
});

/* ─────────────────────────────────────────────────────────
   CUSTOM SCROLL INDICATOR
───────────────────────────────────────────────────────── */
(function () {
  const bar   = document.createElement('div');
  bar.className = 'scroll-bar';
  const thumb = document.createElement('div');
  thumb.className = 'scroll-thumb';
  bar.appendChild(thumb);
  document.body.appendChild(bar);

  function update() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) { thumb.style.display = 'none'; return; }
    thumb.style.display = '';
    const ratio  = window.scrollY / maxScroll;
    const thumbH = Math.max(48, (window.innerHeight / document.documentElement.scrollHeight) * window.innerHeight);
    thumb.style.height = thumbH + 'px';
    thumb.style.top    = (ratio * (window.innerHeight - thumbH)) + 'px';
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  document.addEventListener('mousemove', e => {
    bar.classList.toggle('hovered', e.clientX > window.innerWidth - 40);
  });
  document.addEventListener('mouseleave', () => bar.classList.remove('hovered'));
})();

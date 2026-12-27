(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement, body = document.body, head = $('.head'), EASE = 'cubic-bezier(.65,0,.15,1)';
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const load = el => { $$('[data-srcset],[data-src]', el).forEach(n => { if (n.dataset.srcset) { n.srcset = n.dataset.srcset; n.removeAttribute('data-srcset'); } if (n.dataset.src && n.tagName === 'IMG') { n.src = n.dataset.src; n.removeAttribute('data-src'); } }); return Promise.all($$('img', el).map(im => im.decode().catch(() => {}))); };

  // menu: a drawer on the left, opened by the three lines
  const btn = $('.menu-btn'), nav = $('.nav');
  const menu = on => { root.classList.toggle('menu-open', on); btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', on ? btn.dataset.close : btn.dataset.open); };
  const open = () => root.classList.contains('menu-open');
  btn.addEventListener('click', () => menu(!open()));
  addEventListener('keydown', e => { if (e.key === 'Escape' && open()) { menu(false); btn.focus(); } });
  document.addEventListener('click', e => { if (open() && !e.target.closest('.menu-btn') && (e.target.closest('a') || !e.target.closest('.nav'))) menu(false); });
  document.addEventListener('focusin', e => { if (open() && !head.contains(e.target)) menu(false); });

  // opening: the photographs change by themselves. A slow camera moves in every room; the next room comes in behind three lines, one per column of the ruler
  const op = $('.open');
  if (op && !calm) {
    const sl = $$('.sl', op), lines = $$('.line', op), HOLD = 4600, WIPE = 1500, LAG = 170, TOTAL = HOLD + 2 * (WIPE + 2 * LAG) + 600;
    const ease = t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2, phone = matchMedia('(max-width: 820px)');
    let i = 0, seen = true, busy = false, timer, cams = [];
    const camera = s => {
      const im = $('img', s), m = s.dataset.move; let k;
      if (m === 'three') { cams = [...cams.slice(-1), ...$$('img', s).map((g, q) => g.animate([{ transform: `scale(${q % 2 ? 1.09 : 1})` }, { transform: `scale(${q % 2 ? 1 : 1.09})` }], { duration: TOTAL, easing: 'linear', fill: 'both' }))]; return; }
      if (phone.matches) { const [a, b] = s.dataset.pan.split(',').map(Number), over = im.offsetWidth - op.offsetWidth; k = [a, b].map(v => ({ transform: `translateX(${-over * v / 100}px)` })); }
      else k = m === 'in' ? [{ transform: 'scale(1)' }, { transform: 'scale(1.085)' }] : [m === 'left' ? -1 : 1, m === 'left' ? 1 : -1].map(d => ({ transform: `scale(1.07) translateX(${d * 1.5}%)` }));
      const c = im.animate(k, { duration: TOTAL, easing: 'linear', fill: 'both' }); cams = [...cams.slice(-3), c]; if (!seen) c.pause();
    };
    const after = n => { do n = (n + 1) % sl.length; while (getComputedStyle(sl[n]).display === 'none'); return n; };   // 'three' is for wide screens, 'tall' for phones
    const wait = () => { clearTimeout(timer); if (seen && !busy && !document.hidden) timer = setTimeout(next, HOLD); };
    async function next() {
      if (busy) return; busy = true;
      const n = after(i), a = sl[i], b = sl[n]; await load(b); b.style.clipPath = 'inset(0 0 0 100%)'; b.classList.add('in'); camera(b);
      const t0 = performance.now();
      (function step(now) {
        const P = [0, 1, 2].map(k => ease(clamp((now - t0 - (2 - k) * LAG) / WIPE))), pt = [];
        P.forEach((p, k) => { const r = (k + 1) * 100 / 3, l = r - p * 100 / 3; pt.push(`${l}% 0`, `${l}% 100%`, `${r}% 100%`, `${r}% 0`); lines[k].style.left = l + '%'; lines[k].style.opacity = p > 0 && p < 1 ? 1 : 0; });
        b.style.clipPath = `polygon(${pt.join(',')})`;
        if (Math.min(...P) < 1) return requestAnimationFrame(step);
        b.style.clipPath = ''; a.classList.remove('cur'); b.classList.remove('in'); b.classList.add('cur'); i = n; busy = false; load(sl[after(n)]); wait();
      })(t0);
    }
    const go = () => { cams.forEach(c => seen && !document.hidden ? c.playState === 'paused' && c.play() : c.pause()); wait(); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: .15 }).observe(op);
    document.addEventListener('visibilitychange', go);
    const first = () => { camera(sl[0]); load(sl[after(0)]); wait(); }; const im0 = $('img', sl[0]); im0.complete ? first() : im0.addEventListener('load', first, { once: true });
  }

  // the wall takes the colour of the project in view
  const walls = $$('main > [data-wall]'), [w0, o0] = body.dataset.base.split('|'); let now = w0;
  const wall = () => { if (!walls.length) return; let w = w0, o = o0; for (const s of walls) { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .6 && r.bottom > innerHeight * .1 && s.dataset.wall) { w = s.dataset.wall; o = s.dataset.on; } } if (w !== now) { now = w; body.style.setProperty('--wall', w); body.style.setProperty('--on', o); } };

  // header: on the photograph, then on the wall; steps aside while reading down
  const st0 = $('.stage'); let last = scrollY;
  const bar = () => { const y = scrollY; head.classList.toggle('past', y > (st0 ? st0.offsetHeight - head.offsetHeight : 4)); if (Math.abs(y - last) >= 6) { head.classList.toggle('up', y > last && y > 160 && !open()); last = y; } };
  let tick = false; const all = () => { tick = false; wall(); bar(); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(all); } }, { passive: true });
  addEventListener('resize', all); all();

  // compare line
  $$('.cmp').forEach(c => {
    const r = $('input', c), set = v => { r.value = v; c.style.setProperty('--p', v + '%'); }; let touched = false;
    r.addEventListener('input', () => { touched = true; c.style.setProperty('--p', r.value + '%'); });
    if (calm) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now();
      (function step(t) { if (touched) return; const k = clamp((t - t0) / 1500), q = 1 - (1 - k) ** 3; set(92 - 42 * q); if (k < 1) requestAnimationFrame(step); })(t0);
    }, { threshold: .45 }); io.observe(c);
  });

  // index: a filter leaves the matching covers on the same ruler
  const grid = $('.grid');
  if (grid) {
    const cards = $$('.card', grid), fs = $$('[data-f]'), none = $('.none');
    const apply = k => { if (!fs.some(b => b.dataset.f === k)) k = ''; fs.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === k)); cards.forEach(c => { c.hidden = !!k && !c.dataset.c.split(' ').includes(k); }); const v = cards.filter(c => !c.hidden); cards.forEach(c => c.classList.toggle('lone', v.length === 1 && v[0] === c)); if (none) none.hidden = v.length > 0; };
    fs.forEach(b => b.addEventListener('click', () => { const k = b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.f; apply(k); history.replaceState(null, '', k ? '#' + k : location.pathname); }));
    const hash = () => { apply(location.hash.slice(1)); if (location.hash) scrollTo(0, 0); };
    if (fs.length) { hash(); addEventListener('hashchange', hash); addEventListener('load', () => location.hash && scrollTo(0, 0)); }
  }

  // under the pointer the line passes and the second photograph of the project or service appears
  if (matchMedia('(hover: hover)').matches) $$('.card').forEach(c => { const alt = $('.alt', c); if (!alt) return; let on = false;
      c.addEventListener('pointerenter', async () => { on = true; if (alt.dataset.src) { alt.srcset = alt.dataset.srcset; alt.src = alt.dataset.src; delete alt.dataset.src; delete alt.dataset.srcset; } await alt.decode().catch(() => {}); if (on) c.classList.add('wipe'); });
      c.addEventListener('pointerleave', () => { on = false; c.classList.remove('wipe'); }); });

  // a click on a photograph: the photograph, the room and the project's details
  const lb = $('.lb'), shots = $$('.shot');
  if (lb && shots.length) {
    const d = lb.dataset;
    lb.innerHTML = `<div class="lb-p"><img alt=""></div><div class="lb-i" tabindex="-1"><h2 class="h2"><b></b><span></span></h2><p class="lb-r" aria-live="polite"></p></div><div class="lb-t"><button class="i" type="button">${d.hide}</button><button class="x" type="button">${d.close}</button></div><div class="lb-n"><button class="pv" type="button">${d.prev}</button><span class="n"></span><button class="nx" type="button">${d.next}</button></div>`;
    const info = $('.lb-i', lb), im = $('.lb-p img', lb), ib = $('.i', lb); $('h2 b', lb).textContent = d.name; $('h2 span', lb).textContent = d.tag;
    ['.p-info .txt', '.p-info .meta'].forEach(s => { const n = $(s); if (n) info.append(n.cloneNode(true)); });
    let i = 0, first = true;
    const show = (n, dir = 1) => {
      i = (n + shots.length) % shots.length; const s = shots[i], small_ = $('img', s);
      im.src = small_.currentSrc || small_.src; const big = new Image(); big.src = s.href; const at = i; big.decode().then(() => { if (at === i) im.src = s.href; }).catch(() => {}); im.alt = small_.alt;
      lb.classList.toggle('paper', 'paper' in s.dataset); if ('paper' in s.dataset) im.src = s.href;
      $('.lb-r', lb).textContent = s.dataset.room; $('.n', lb).textContent = `${i + 1} / ${shots.length}`;
      if (!calm && !first) im.animate([{ clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 650, easing: EASE }); first = false;
    };
    shots.forEach((s, n) => s.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); first = true; show(n); lb.showModal(); info.scrollTop = 0; }));
    ib.onclick = () => { ib.textContent = lb.classList.toggle('bare') ? d.info : d.hide; };
    $('.x', lb).onclick = () => lb.close(); $('.pv', lb).onclick = () => show(i - 1, -1); $('.nx', lb).onclick = () => show(i + 1);
    $('.lb-p', lb).onclick = () => show(i + 1);
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i - 1, -1); if (e.key === 'ArrowRight') show(i + 1); });
    lb.addEventListener('close', () => shots[i].focus({ preventScroll: true }));
    let x0 = null; const P = $('.lb-p', lb); P.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    P.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
  }

  // films start when they come into view
  $$('video[data-auto]').forEach(v => { if (calm) return; new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .25 }).observe(v); });
  if (calm) $$('video').forEach(v => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });

  // the 360 tour loads only when asked for
  $$('.tour-f').forEach(t => $('button', t).addEventListener('click', () => {
    const f = document.createElement('iframe'); f.src = t.dataset.src; f.title = $('button', t).textContent; f.allow = 'fullscreen; gyroscope; accelerometer; xr-spatial-tracking'; f.allowFullscreen = true; t.replaceChildren(f);
  }));

  // enquiry form: only the live domain sends
  const form = $('.form');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault(); const d = form.dataset, st = $('.status', form), b = $('.send button', form), bad = [];
    $$('[required]', form).forEach(f => { const ok = f.value.trim() && f.checkValidity(); f.setAttribute('aria-invalid', !ok); if (!ok) bad.push(f); });
    if (bad.length) { st.textContent = d.miss; bad[0].focus(); return; }
    if ([...form.elements.attachment.files].reduce((s, f) => s + f.size, 0) > 10 * 1048576) { st.textContent = d.big; return; }
    if (!/(^|\.)lachinguluyev\.com$/.test(location.hostname)) { st.textContent = d.local; return; }
    b.disabled = true; st.textContent = d.sending;
    try { const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) }); if (!r.ok) throw 0; form.reset(); st.textContent = d.ok; }
    catch { st.textContent = d.err; }
    b.disabled = false;
  });
})();

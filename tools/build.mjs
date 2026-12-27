// node tools/build.mjs          -> site/ with .html links (opens by double click)
// node tools/build.mjs --prod   -> clean URLs for Vercel
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { LANGS, T, CONTACT, PROJECTS, RECOGNITION, CATS, room } from '../src/content.mjs';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(ROOT, 'site');
const PROD = process.argv.includes('--prod'), DOMAIN = 'https://lachinguluyev.com';
const IM = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/images.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const svg = (n, box) => fs.readFileSync(path.join(ROOT, `src/LACHIN-INTERIORS_${n}_black.svg`), 'utf8')
  .replace(/<svg[^>]*>/, `<svg viewBox="${box}" aria-hidden="true">`).replace(/fill="#141414"/g, 'fill="currentColor"').replace(/(\d+\.\d{2})\d+/g, '$1').trim();
// text on a wall is ink or white, whichever reads better; the build stops if neither reaches 4.5 : 1
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
const on = w => { const l = lum(w), k = (l + .05) / (lum('#141414') + .05), h = 1.05 / (l + .05); if (Math.max(k, h) < 4.5) throw Error('contrast on ' + w); return k > h ? '#141414' : '#ffffff'; };
const paint = w => `--wall:${w};--on:${on(w)}`, data = w => `data-wall="${w}" data-on="${on(w)}"`;
const LOGO = svg('Primary', '70 70 1208.35 77.38'), MARK = LOGO.replace('1208.35', '470.85').replace(/(<path[^>]*>)\s*(?:<\/path>)?\s*<path[^>]*>(?:<\/path>)?/, '$1');   // the word LACHIN alone
// header: LACHIN with INTERIORS over VISUALS beside it; the small words start at the cap line and end on the baseline of LACHIN
const HEAD = MARK.replace('70 70 470.85 77.38', '70 70 740 77.38').replace('</svg>', '<g class="words"><text x="586" y="97.9">INTERIORS</text><text x="586" y="143.9">VISUALS</text></g></svg>');

function page(lang, slug, render) {
  const up = lang === 'en' ? '' : '../', t = o => typeof o === 'string' ? o : o[lang];
  const href = (s, l = lang) => {
    const dir = l === 'en' ? up : (l === lang ? '' : up + l + '/');
    if (PROD) return '/' + (l === 'en' ? '' : l + '/') + (s === 'index' ? '' : s);
    return dir + s + '.html';
  };
  const abs = (s, l) => DOMAIN + '/' + (l === 'en' ? '' : l + (s === 'index' ? '' : '/')) + (s === 'index' ? '' : s);
  const A = PROD ? '/assets/' : up + 'assets/';
  const url = (s, k, w) => `${A}img/${s}/${k}-${w}.webp`, set = (s, k) => IM[s][k].s.map(w => `${url(s, k, w)} ${w}w`).join(', ');
  const img = (s, k, { alt = '', sizes = '100vw', eager = false, cls = '', phone = null, later = false } = {}) => {
    const m = IM[s]?.[k]; if (!m) throw Error(`no image ${s}/${k}`);
    const mid = m.s.find(w => w >= 960) ?? m.s.at(-1), d = later ? 'data-' : '';
    const tag = `<img${cls ? ` class="${cls}"` : ''} ${d}srcset="${set(s, k)}" sizes="${sizes}" ${d}src="${url(s, k, mid)}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${later ? '' : eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
    return phone ? `<picture><source media="(max-width:820px)" ${d}srcset="${set(s, phone)}" sizes="${IM[s][phone].w / IM[s][phone].h > .9 ? '180vw' : '110vw'}">${tag}</picture>` : tag;
  };
  const big = (s, k) => `${A}img/${s}/${k}-${IM[s][k].s.at(-1)}.webp`;
  const c0 = r => ` style="${paint(r.wall ?? '#ffffff')}" data-base="${r.wall ?? '#ffffff'}|${on(r.wall ?? '#ffffff')}"`;
  const wl = (label, h, cur = false, x = '') => `<a href="${h}"${cur ? ' aria-current="page"' : ''}${x}><span class="w" data-t="${esc(label)}">${label}</span></a>`;
  const c = { lang, slug, t, href, abs, A, img, big, wl };
  const r = render(c);
  const langs = LANGS.map(l => `<a href="${href(slug, l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}><span class="w" data-t="${l.toUpperCase()}">${l.toUpperCase()}</span></a>`).join('');
  const nav = ['interiors', 'visuals', 'services', 'about', 'contact'].map(s => `<li>${wl(t(T.nav[s]), href(s), slug === s || r.cat === s)}</li>`).join('');
  const group = k => `<div><b>${wl(t(T.nav[k]), href(k))}</b><ul>${CATS[k].map(([id, n]) => `<li>${wl(t(n), href(k) + '#' + id)}</li>`).join('')}</ul></div>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfessionalService', '@id': DOMAIN + '/#studio', name: 'LACHIN INTERIORS', url: DOMAIN + '/', logo: DOMAIN + '/assets/brand/icon-512.png', image: DOMAIN + '/assets/og/default.jpg', email: CONTACT.email, telephone: CONTACT.tel, founder: { '@id': DOMAIN + '/#lachin' }, areaServed: ['Azerbaijan', 'Worldwide'], knowsAbout: ['Residential interior design', 'Hospitality interior design', 'Commercial interior design', 'Architectural rendering', 'Product visualisation', 'Real-time interactive technology'], address: { '@type': 'PostalAddress', streetAddress: 'Khagani Street, Nasimi', addressLocality: 'Baku', addressCountry: 'AZ' }, openingHours: 'Mo-Fr 09:00-18:00', sameAs: CONTACT.social.map(s => s[1]) },
    { '@type': 'Person', '@id': DOMAIN + '/#lachin', name: 'Lachin Guluyev', jobTitle: 'Interior Designer & 3D Visualisation Artist', worksFor: { '@id': DOMAIN + '/#studio' }, url: DOMAIN + '/about' }] };
  const og = `${DOMAIN}/assets/og/${r.og ?? 'default'}.jpg`;
  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.desc)}">
<link rel="canonical" href="${abs(slug, lang)}">
${LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(slug, l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${abs(slug, 'en')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="LACHIN INTERIORS">
<meta property="og:title" content="${esc(r.title)}"><meta property="og:description" content="${esc(r.desc)}">
<meta property="og:url" content="${abs(slug, lang)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${r.wall ?? '#ffffff'}">
<script>document.documentElement.className='js'</script>
<link rel="icon" href="${A}brand/icon.svg" type="image/svg+xml"><link rel="icon" href="${A}brand/icon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="${A}brand/icon-180.png">
<link rel="preload" href="${A}fonts/LI-Jost.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${PROD ? '/' : up}css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="${r.over ? 'over' : ''}"${c0(r)}>
<a class="skip" href="#main">${t(T.nav.skip)}</a>
<header class="head">
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t(T.nav.menu)}" data-open="${t(T.nav.menu)}" data-close="${t(T.nav.close)}"><i></i><i></i><i></i></button>
<a class="logo" href="${href('index')}" aria-label="LACHIN, Interiors, Visuals">${HEAD}</a>
<nav id="nav" class="nav" aria-label="${t(T.nav.menu)}"><ul class="nav-l">${nav}</ul><div class="nav-b"><div class="langs" role="group" aria-label="${t(T.nav.lang)}">${langs}</div><p><a href="tel:${CONTACT.tel}">${CONTACT.phone}</a><br><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p></div></nav>
</header>
<main id="main">
${r.body.trim()}
</main>
<footer class="foot">
<div class="foot-a">
<div class="foot-l"><p class="h1">${t(T.home.intro)}</p>
<address><small>${t(T.con.baku)}</small>${t(T.con.bakuA)}<small>${t(T.con.sum)}</small>${t(T.con.sumA)}</address></div>
${group('interiors')}
${group('visuals')}
<ul>${['projects', 'services', 'about', 'contact'].map(k => `<li>${wl(t(T.nav[k]), href(k))}</li>`).join('')}</ul>
</div>
<div class="foot-b">
<p><a href="tel:${CONTACT.tel}">${CONTACT.phone}</a><br><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><br>${t(T.con.hours)}</p>
<div class="foot-r"><div class="founded" role="img" aria-label="LACHIN, Interiors, Visuals">${HEAD}</div></div>
<ul class="social">${CONTACT.social.map(([n, u]) => `<li>${wl(n, u, false, ' target="_blank" rel="noopener"')}</li>`).join('')}</ul>
</div>
</footer>
<script src="${PROD ? '/' : up}js/main.js" defer></script>
</body>
</html>
`;
  const f = path.join(OUT, lang === 'en' ? '' : lang, slug + '.html');
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html.replace(/(\d) m²/g, '$1\u00a0m²'));
}

const byId = id => PROJECTS.find(p => p.id === id);
const sub = (p, t) => [p.kind && t(p.kind), p.place && t(p.place), p.year].filter(Boolean).join(', ');
const tag = (p, t) => p.kind ? t(p.kind) : sub(p, t);
const nm = n => `<b${/^[BDEFHIİKLMNPR]/.test(n) ? ' class="st"' : ''}>${n.replace('Santa Fe', 'Santa\u00a0Fe')}</b>`;   // names that start with a stem are pulled onto the margin
const two = (h, t) => `${t(h[0])} <b>${t(h[1])}</b>`;                     // light, then medium: the end state carries the weight
const cap = (p, c) => `<b>${p.name}</b><span>${tag(p, c.t)}</span>`;
// [pair, left, right, flip]: flip puts the second image of the pair on the left
const compare = (c, [key, a, b, flip], sizes) => `<figure class="cmp-f"><div class="cmp${a === 'scene' ? ' cmp--scene' : ''}">${c.img('pairs', key + (flip ? '-b' : '-a'), { alt: c.t(T.pair[a]), sizes })}${c.img('pairs', key + (flip ? '-a' : '-b'), { alt: c.t(T.pair[b]), sizes, cls: 'over' })}<i class="line"></i><input type="range" min="0" max="100" step="0.5" value="50" aria-label="${c.t(T.pair.aria)}: ${c.t(T.pair[a])} / ${c.t(T.pair[b])}"></div><figcaption><span>${c.t(T.pair[a])}</span><b>${c.t(T.pair[b])}</b></figcaption></figure>`;
const pairs = (c, P, { extra = '', wall = null, cls = '' } = {}) => `<section class="pairs ${cls}"${wall ? ` ${data(wall)}` : ''}><div class="pairs-h"><h2 class="h2">${two(P.h, c.t)}</h2>${P.t ? `<p class="txt">${c.t(P.t)}</p>` : ''}${extra}</div>${P.items.map(i => compare(c, i, '(max-width:820px) 100vw, 40vw')).join('')}</section>`;
const recog = c => `<section class="recog"><h2 class="h2">${c.t(T.home.recog)}</h2><ul>${RECOGNITION.map(r => `<li><span class="y">${r.y}</span><b>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.who}</a>` : r.who}</b><span>${c.t(r.what)}</span></li>`).join('')}</ul></section>`;
// the ruler: 12 columns, one gutter; a row of photographs has one height
const SIZE = { 4: '(max-width:820px) 100vw, 31vw', 6: '(max-width:820px) 100vw, 47vw', 8: '(max-width:820px) 130vw, 63vw', 12: '(max-width:820px) 130vw, 94vw' };
const RT = 'real-time-app', VR = '360-virtual-reality', TOUR = 'https://kuula.co/share/collection/7djzH?logo=1&amp;info=1&amp;fs=1&amp;vr=1&amp;sd=1&amp;thumbs=1';

const OWN = { 'real-time': RT, 'virtual-reality': VR };   // parts with a page of their own
// opening photographs of the home page (src/opening). They change by themselves: no links, no buttons.
// [image, camera from [x, y, scale], camera to]: x and y in % of the photograph that stay in the middle of the movement; on phones the camera travels from px to py across the room
const OPEN = [['1', 'in', 52, 60, 30, 58], ['2', 'left', 50, 55, 62, 30], [['14:78', '15:52', '16:50'], 'three'], ['14', 'tall', 50, 50, 55, 95], ['3', 'in', 50, 45, 30, 48], ['4', 'right', 45, 55, 28, 62], ['5', 'left', 50, 55, 78, 46], ['15', 'tall', 50, 50, 28, 62], ['6', 'in', 52, 55, 40, 62], ['7', 'right', 45, 58, 25, 50], ['8', 'in', 50, 58, 45, 60], ['16', 'tall', 50, 50, 30, 78], ['9', 'in', 54, 50, 40, 62], ['10', 'right', 50, 55, 30, 62], ['11', 'left', 50, 55, 66, 36], ['12', 'in', 45, 50, 36, 56], ['13', 'right', 50, 55, 26, 56]];
// upright photographs: 'three' puts them side by side, one per column (wide screens); 'tall' shows one alone (phones only)
const home = c => {
  const { t, img, href } = c, su = byId('sumgayit-built');
  const pic = (p, d, k, n) => `<a class="tile s${n}" href="${href(p.id)}">${img(d, k, { alt: '', sizes: SIZE[n] })}<span class="cap">${cap(p, c)}</span></a>`;
  const pj = (id, k, n) => pic(byId(id), id, k, n);
  const half = (kind, text, d, k) => `<article><a class="tile s6" href="${href(kind)}" tabindex="-1" aria-hidden="true">${img(d, k, { alt: '', sizes: SIZE[6] })}</a><h2 class="h1"><a href="${href(kind)}">${t(T.nav[kind])}</a></h2><p class="txt">${t(text)}</p><ul>${CATS[kind].map(([key, n]) => `<li>${c.wl(t(n), href(kind) + '#' + key)}</li>`).join('')}</ul></article>`;
  return { over: true, title: t(T.home.title), desc: t(T.home.desc), body: `
<section class="stage open">
<div class="slides" aria-hidden="true">${OPEN.map(([k, move, x, y, a, b], i) => move === 'three' ? `<div class="sl three" data-move="three">${k.map(q => { const [f, px] = q.split(':'); return `<span style="--px:${px}%">${img('opening', f, { sizes: '46vw', later: true })}</span>`; }).join('')}</div>` : `<div class="sl${i ? '' : ' cur'}${move === 'tall' ? ' tall' : ''}" data-move="${move}" data-pan="${a},${b}" style="--x:${x}%;--y:${y}%;--p:${a}">${img('opening', k, { sizes: '(max-width:820px) 180vw, 108vw', eager: !i, later: !!i })}</div>`).join('')}<i class="line"></i><i class="line"></i><i class="line"></i></div>
<div class="stage-b"><h1 class="pairline">${nm(t(T.home.h1[0]))} <span>${t(T.home.h1[1])}</span></h1></div>
</section>
<section class="sel"><div class="bar"><h2>${t(T.home.sel)}</h2><a class="u" href="${href('projects')}">${t(T.home.all)}</a></div>
<div class="mod">${pj('armoni-residence', '1', 8)}${pj('knightsbridge-residence', '1', 4)}${pj('dream-land-interior', '1', 4)}${pj('white-city-apartment', '1', 8)}${pj('riviera', '1', 8)}${pj('sea-breeze-hotel', '1', 4)}${pj('santafe-2025', '2', 4)}${pj('sea-breeze-villa', '1', 8)}</div></section>
<section class="intro"><p class="lead">${t(T.home.intro)}</p><p><a class="u" href="${href('services')}">${t(T.home.introLink)}</a></p></section>
<section class="two">${half('interiors', T.home.fields.id, 'white-city-apartment', '2')}${half('visuals', T.home.fields.viz, 'riviera', '3')}</section>
${pairs(c, { h: T.home.pair, t: T.home.pairText, items: [['villa-exterior', 'render', 'site', true], ['sumgayit-kitchen', 'render', 'photo']] }, { extra: `<div class="pairs-cap">${[byId('villa-143'), su].map(p => `<a class="cap" href="${href(p.id)}"><b>${p.name}</b><span>${sub(p, t)}</span></a>`).join('')}</div>` })}
${recog(c)}` };
};

// order of the index, row by row on the ruler, with the columns each cover takes
const ROWS = [['mountain-house', 12], ['armoni-residence', 8], ['white-city-apartment', 4], ['knightsbridge-residence', 4], ['riviera', 8], ['sea-breeze-hotel', 4], ['dream-land-interior', 4], ['sumgayit-built', 4], ['sumgayit-apartment', 4], ['villa-143', 4], ['swiss-archviz', 4], ['interactive-application', 12], ['sea-breeze-villa', 8], ['santafe-2025', 4], ['tour', 8], ['farnsworth-house', 4], ['miami-towers', 4], ['philadelphia', 8]];
const ORDER = ROWS.map(r => r[0]).filter(x => x !== 'tour');
const list = ORDER.map(byId); if (list.some(x => !x) || list.length !== PROJECTS.length) throw Error('ORDER mismatch');
const cover = p => ['sumgayit-built', 'farnsworth-house', 'santafe-2025'].includes(p.id) ? '2' : '1';
const second = { 'sumgayit-built': '3', 'farnsworth-house': '3', 'santafe-2025': '1', 'villa-143': '2', 'interactive-application': '2', 'mountain-house': '4', 'philadelphia': '3', 'miami-towers': null };

// the 360° tour hangs in the index like a project and opens its own page
const ARMONI = { id: VR, name: 'Armoni Residence', cat: 'visuals virtual-reality', kind: T.svc.vrKind, place: { en: 'Baku', de: 'Baku', az: 'Bakı' }, im: ['studio', 'tour'] };
// index pages: all projects, or one main category with its three parts
const index = kind => c => {
  const { t, img, href, wl } = c, L = ROWS.map(([id, n]) => [id === 'tour' ? ARMONI : byId(id), n]).filter(([p]) => !kind || p.cat.startsWith(kind));
  return { cat: kind, title: t(kind ? T.proj.titles[kind] : T.proj.title), desc: t(kind ? T.proj.descs[kind] : T.proj.desc), body: `
<div class="page-h"><h1 class="vh">${t(kind ? T.nav[kind] : T.nav.projects)}</h1>
<div class="filter h1">${[['projects', T.proj.all], ['interiors', T.nav.interiors], ['visuals', T.nav.visuals]].map(([s, l]) => wl(t(l), href(s), s === (kind ?? 'projects'))).join('')}</div>
${kind ? `<div class="filter parts" role="group" aria-label="${t(T.proj.filter)}">${CATS[kind].map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="false"><span class="w" data-t="${t(l)}">${t(l)}</span></button>`).join('')}</div>` : ''}</div>
<div class="mod grid">${L.map(([p, n], i) => { const [d, k] = p.im ?? [p.id, cover(p)], s2 = p.im ? null : second[p.id] === undefined ? '2' : second[p.id];
    return `<a class="tile card s${n}" data-c="${p.cat}" href="${href(p.id)}">${img(d, k, { alt: '', sizes: SIZE[n], eager: i < 1 })}${s2 ? img(p.id, s2, { alt: '', sizes: SIZE[n], later: true, cls: 'alt' }) : ''}<i class="line"></i><span class="cap">${cap(p, c)}</span></a>`; }).join('\n')}</div>
${kind ? `<p class="none lead" hidden>${t(T.proj.none)} <a class="u" href="${href('contact')}">${t(T.proj.noneB)}</a></p>` : ''}` };
};

const project = p => c => {
  const { t, img, href, A, big } = c, at = list.indexOf(p), nx = list[(at + 1) % list.length], pv = list.at(at - 1), kind = p.cat.split(' ')[0];
  const cats = CATS[kind].filter(([k]) => p.cat.includes(k)).map(([k, n]) => `<a class="u" href="${href(kind)}#${k}">${t(n)}</a>`).join('<br>');
  const meta = `<dl class="meta"><div><dt>${t(T.meta.cat)}</dt><dd>${cats}</dd></div>${p.meta.map(([k, v]) => `<div><dt>${t(T.meta[k])}</dt><dd>${t(v)}</dd></div>`).join('')}</dl>`;
  const text = p.text.map(x => `<p>${t(x)}</p>`).join('') + (p.film ? `<p><a class="u" href="${p.film}" target="_blank" rel="noopener">${t(T.proj.film)}</a></p>` : '') + (p.link ? `<p><a class="u" href="${href(p.link[0])}">${t(p.link[1])}</a></p>` : '');
  const shot = (k, sizes, o = {}) => { const rm = room(p.id, k), pl = k === 'plan'; return `<a class="shot ${o.cls ?? ''}${pl ? ' plan' : ''}" href="${big(p.id, k)}" data-room="${rm ? t(rm) : ''}"${pl ? ' data-paper' : ''} aria-label="${t(T.proj.open)}${rm ? ': ' + t(rm) : ''}"${o.y ? ` style="--y:${o.y}%"` : ''}>${pl ? `<img src="${A}img/${p.id}/plan-line.webp" width="1580" height="1530" alt="${p.name}, ${t(T.proj.plan)}" loading="lazy">` : img(p.id, k, { alt: `${p.name}${rm ? ', ' + t(rm) : ', ' + tag(p, t)}`, sizes, ...o, cls: '' })}</a>`; };
  const ph = { 'mountain-house': '3', 'sea-breeze-villa': '3', 'philadelphia': '2' }[p.id];
  const name = `<h1 class="${p.open ? 'pairline' : 'h1'}">${nm(p.name)} <span>${tag(p, t)}</span></h1>`, info = `<div class="p-info"><div class="txt">${text}</div>${meta}</div>`;
  const film = n => `<video class="tile s${n}" src="${A}video/${p.video}.webm" autoplay muted loop playsinline poster="${big(p.id, '1')}" aria-label="${esc(p.name)}"></video>`;
  const cells = p.grid.split(' ').map(x => x.split(':')), sum = cells.reduce((a, x) => a + +x[1], p.open ? 0 : 4); if (sum % 12) throw Error(`${p.id}: the grid does not fill its rows (${sum})`);
  const tiles = cells.map(([k, n, y], i) => k === 'film' ? film(n) : shot(k, SIZE[n], { cls: `tile s${n}`, y, eager: !p.open && !i })).join('');
  const top = p.open ? `<section class="stage at-${p.id}">${shot(p.open, '100vw', { eager: true, phone: ph })}<div class="stage-b">${name}</div></section>\n${info}` : '';
  const pics = `<section class="mod">${p.open ? '' : `<div class="s4 text">${name}${info}</div>`}${tiles}</section>`;
  const strip = p.strip ? `<figure class="strip">${img(p.id, 'strip', { alt: t(p.strip), sizes: '100vw' })}<figcaption>${t(p.strip)}</figcaption></figure>` : '';
  const go = (q, l, cls) => `<a class="${cls}" href="${href(q.id)}"><span class="tile">${img(q.id, cover(q), { alt: '', sizes: '(max-width:820px) 44vw, 16vw' })}</span><span class="cap"><small>${t(l)}</small><b>${q.name}</b><span>${tag(q, t)}</span></span></a>`;
  return { cat: kind, wall: p.wall, over: !!p.open, og: p.id, title: `${p.name} | LACHIN INTERIORS`, desc: t(p.text[0]), body: `${top}
${pics}${p.pairs ? pairs(c, p.pairs) : ''}${strip}
<nav class="pn" aria-label="${t(T.nav.projects)}">${go(pv, T.proj.prev, 'pv')}${go(nx, T.proj.next, 'nx')}</nav>
<dialog class="lb" aria-label="${esc(p.name)}" data-prev="${t(T.proj.prevImg)}" data-next="${t(T.proj.nextImg)}" data-close="${t(T.nav.close)}" data-info="${t(T.proj.info)}" data-hide="${t(T.proj.hide)}" data-name="${esc(p.name)}" data-tag="${esc(tag(p, t))}"></dialog>` };
};

// services: one quiet row per service, 4 + 4 + 4 columns: photograph, name with a sentence, what you receive. [photograph, second photograph under the pointer, link]
const WORK = [['opening/1', 'opening/7', 'interiors'], ['riviera/1', 'sea-breeze-hotel/1', 'visuals#architectural'], ['santafe-2025/2', 'santafe-2025/3', 'visuals#product'], ['interactive-application/1', 'interactive-application/2', RT], ['studio/tour', 'opening/9', VR]];
const services = c => {
  const { t, img, href } = c, S = T.svc; if (S.rows.length !== WORK.length) throw Error('WORK mismatch');
  const row = ([name, text, get], i) => { const [a, b, to] = WORK[i], [pg, id] = to.split('#'), link = href(pg) + (id ? '#' + id : ''), sizes = '(max-width:820px) 110vw, 34vw';
    return `<article class="sv card"><a class="tile" href="${link}" tabindex="-1" aria-hidden="true">${img(...a.split('/'), { alt: '', sizes, eager: !i })}${img(...b.split('/'), { alt: '', sizes, later: true, cls: 'alt' })}<i class="line"></i></a><div><h2 class="h1"><a href="${link}">${t(name)}</a></h2><p class="txt">${t(text)}</p></div><ul>${get.map(x => `<li>${t(x)}</li>`).join('')}</ul></article>`; };
  return { title: t(S.title), desc: t(S.desc), body: `
<div class="sv-h"><h1 class="h1"><b>${t(T.nav.services)}</b></h1><p class="txt">${t(S.lead)}</p></div>
<section class="svs">${S.rows.map(row).join('\n')}</section>
<section class="end"><p class="h1">${t(S.end)}</p><a class="u" href="${href('contact')}">${t(S.endB)}</a></section>` };
};

// about: the portrait (it never changes) and one answer
const about = c => {
  const { t, img } = c, S = T.about;
  return { title: t(S.title), desc: t(S.desc), body: `
<section class="ab"><figure>${img('studio', 'portrait', { alt: 'Lachin Guluyev', sizes: '(max-width:820px) 130vw, 66vw', eager: true })}<figcaption class="cap"><b>Lachin Guluyev</b><span>${t(S.role)}</span></figcaption></figure>
<div class="ab-t"><div class="ab-q"><h1>${t(S.ask)}</h1><p>${esc(t(S.say))}</p></div><div class="txt">${S.p.map(x => `<p>${t(x)}</p>`).join('')}</div></div></section>
<section class="mod seen"><h2 class="h2 s12">${t(T.home.recog)}</h2>${RECOGNITION.map(r => { const tag = r.url ? 'a' : 'div'; return `<${tag} class="s3"${r.url ? ` href="${r.url}" target="_blank" rel="noopener"` : ''}><span class="tile">${img(...r.im.split('/'), { alt: '', sizes: '(max-width:820px) 50vw, 24vw' })}</span><span class="cap"><b>${r.who}${r.y ? `, ${r.y}` : ''}</b><span>${t(r.what)}</span></span></${tag}>`; }).join('')}</section>` };
};

const realtime = c => {
  const { t, img, href, A } = c, S = T.rt, V = T.svc, ia = byId('interactive-application'), ph = byId('philadelphia');
  return { cat: 'visuals', over: true, wall: ia.wall, og: ia.id, title: t(S.title), desc: t(S.desc), body: `
<section class="stage">${img(ia.id, '1', { alt: t(S.lead), sizes: '100vw', eager: true })}<div class="stage-b"><h1 class="pairline"><span>${t(S.h[0])}</span> <b>${t(S.h[1])}</b></h1></div></section>
<section class="rt-lead"><p class="lead">${t(S.lead)}</p><div>${S.use.map(([a, b]) => `<p><b>${t(a)}</b><br>${t(b)}</p>`).join('')}</div></section>
<figure class="rt-film"><video src="${A}video/realtime.webm" muted loop playsinline preload="none" poster="${c.big(ia.id, '4')}" data-auto aria-label="${ia.name}"></video><figcaption>${t(S.cap)}</figcaption></figure>
<section class="rt-in"><a class="im" href="${href(ia.id)}">${img(ia.id, '2', { alt: `${ia.name}, ${t(room(ia.id, '2'))}`, sizes: '(max-width:820px) 100vw, 60vw' })}</a><div><dl>${S.can.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>
<ul class="rt-l"><li><a class="u" href="https://youtu.be/pf0lx6K9D1w" target="_blank" rel="noopener">${t(S.film)}</a> <span>${t(S.yt)}</span></li><li><a class="u" href="https://youtu.be/a_ybmyr-shw" target="_blank" rel="noopener">${t(S.film2)}</a> <span>${t(S.yt)}</span></li><li><a class="u" href="${href(ia.id)}">${ia.name}</a> <span>${tag(ia, t)}</span></li><li><a class="u" href="${href(ph.id)}">${ph.name}</a> <span>${tag(ph, t)}</span></li></ul></div></section>` };
};

const virtual = c => {
  const { t, img } = c, V = T.svc;
  return { cat: 'visuals', wall: '#141414', title: t(V.vrTitle), desc: t(V.vrDesc), body: `
<section class="tour"><div class="tour-t"><h1 class="h1">${two(V.tourH, t)}</h1><p class="txt">${t(V.tourT)}</p></div>
<div class="tour-f" data-src="${TOUR}">${img('studio', 'tour', { alt: 'Armoni Residence', sizes: '100vw', eager: true })}<button type="button">${t(V.tourB)}</button></div>
<p><a class="u" href="${TOUR}" target="_blank" rel="noopener">${t(V.tourO)}</a></p></section>` };
};

const contact = c => {
  const { t } = c, S = T.con, msg = k => ` data-${k}="${esc(t(S[k]))}"`;
  return { title: t(S.title), desc: t(S.desc), body: `
<div class="contact"><div class="con-p">${c.img('knightsbridge-residence', '5', { alt: '', sizes: '(max-width:820px) 100vw, 40vw', eager: true })}</div><div class="con-b">
<h1 class="h1">${two(S.ask, t)}</h1>
<div class="con-i"><p><a class="mail" href="mailto:${CONTACT.email}">${CONTACT.email}</a><a class="mail" href="tel:${CONTACT.tel}">${CONTACT.phone}</a></p>
<p><b>${t(S.baku)}</b><br>${t(S.bakuA)}</p><p><b>${t(S.sum)}</b><br>${t(S.sumA)}</p><p>${t(S.hours)}</p></div>
<form class="form" novalidate action="https://formsubmit.co/ajax/${CONTACT.email}" method="post" enctype="multipart/form-data"${['ok', 'err', 'big', 'local', 'miss', 'sending'].map(msg).join('')}>
<input type="hidden" name="_subject" value="New enquiry, lachinguluyev.com"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="language" value="${c.lang}">
<fieldset><legend>${t(S.need)}</legend><div class="opts">${[[t(T.role.id), 'Interior design', 1], [t(T.role.viz), '3D visualisation'], [t(S.both), 'Both']].map(([l, v, on]) => `<label><input type="radio" name="service" value="${v}"${on ? ' checked' : ''}><span class="w" data-t="${l}">${l}</span></label>`).join('')}</div></fieldset>
<label class="f"><span>${t(S.name)}</span><input name="name" autocomplete="name" required></label>
<label class="f"><span>${t(S.mail)}</span><input name="email" type="email" autocomplete="email" required></label>
<label class="f f--w"><span>${t(S.msg)}</span><textarea name="message" rows="4" required></textarea></label>
<label class="f"><span>${t(S.area)}</span><input name="area" inputmode="decimal"></label>
<label class="f"><span>${t(S.files)}</span><input name="attachment" type="file" multiple accept="image/*,.pdf,.dwg,.dxf,.zip"></label>
<p class="f--w send"><button type="submit">${t(S.send)}</button><span class="status" role="status" aria-live="polite"></span></p>
</form></div></div>` };
};

for (const l of LANGS) {
  page(l, 'index', home); page(l, 'projects', index()); for (const k of Object.keys(CATS)) page(l, k, index(k)); page(l, 'services', services); page(l, 'about', about); page(l, 'contact', contact); page(l, RT, realtime); page(l, VR, virtual);
  for (const p of PROJECTS) page(l, p.id, project(p));
}
const slugs = ['index', 'projects', 'interiors', 'visuals', 'services', 'about', 'contact', RT, VR, ...PROJECTS.map(p => p.id)];
const U = (s, l) => DOMAIN + '/' + (l === 'en' ? '' : l + (s === 'index' ? '' : '/')) + (s === 'index' ? '' : s);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${LANGS.flatMap(l => slugs.map(s => `<url><loc>${U(s, l)}</loc></url>`)).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${DOMAIN}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'vercel.json'), JSON.stringify({ cleanUrls: true, trailingSlash: false,
  redirects: [['/course', '/'], ['/project', '/projects']].map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: [{ source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }] }, null, 2));
console.log(`${LANGS.length * slugs.length} pages, ${PROD ? 'production' : 'local'} links`);

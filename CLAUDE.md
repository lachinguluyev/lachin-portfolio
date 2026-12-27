# LACHIN INTERIORS website (local, not published)

New site for lachinguluyev.com. The domain stays, the brand inside is LACHIN INTERIORS. The live site is `../PROJECT1` (repo lachin-portfolio, branch master, Vercel auto-deploy). Do not change or push it until Lachin says so.

## Design system (version 2, 2026-12-28)
References Lachin sent: yoointerior.com (statement that switches on scroll, uneven photo grid, giant logo in the footer), wangan.studio (photo fills the screen, quiet menu, large two-column works), davudfarzulla.com (slides with name and counter, text stays while photos pass). Take the principle, never copy their look. Version 1 is kept in `versiya-1/`; do not edit it.
Niche: interior design and visuals. Two main categories with parts (Lachin's structure, `CATS` in content.mjs): Interiors = Residential, Hospitality, Commercial; Visuals = Architectural renders, Product visuals, Real-time interactive technology, 360° virtual reality. The whole menu sits in a drawer behind three lines left of the logo (Lachin's request, after davudfarzulla.com); it lists Interiors, Visuals, Services, About, Contact, the parts appear on the page of their category, never in the menu. Hospitality and Commercial have no project yet; their filter shows one sentence and a link to Contact. Two parts have their own page: `real-time-app` and `360-virtual-reality` (Kuula tour of Armoni Residence, also a card in the index, `ARMONI` in build.mjs).
1. The room fills the screen. `.stage` = full-screen photo with the logo and the name on it.
2. The wall. Each project has `wall`, a colour taken from its own render; it paints the project page; the home page and the indexes are white. `on()` in build.mjs picks ink or white and stops the build under 4.5 : 1.
3. The line. One movement for every image change: a thin vertical line passes and the next image is behind it (opening slides, the menu drawer, card hover, compare slider, photo viewer).
4. The logo's two weights: Medium (500) = the name or active state, Light (300; 350 at text size) = what describes it. Only the logo is in spaced capitals. No radius, no shadows.
5. Small and tidy type (Lachin's correction, reference Wangan). Text about 15 px, titles and statements 26 to 40 px (`--title`). Size belongs to the photos, never to the words. The footer is Bone with quiet columns. No giant logo, no large call to action.
6. The ruler (Lachin's correction, reference davudfarzulla.com: "as if drawn with a ruler"). 12 columns, one margin `--pad`, one gutter `--gap`, on every page. Portrait photo 4 columns, landscape 8, pair 6, whole row 12; photos in a row have one height (`--row`). Names lie on the photos, bottom left, the kind bottom right. No free placement, no offsets, no uneven sizes. (An airy YOO-like arrangement was tried and replaced the same day.)
- Header logo: LACHIN with two small words beside it, INTERIORS over VISUALS (Lachin's request, after the YOO logo; `HEAD` in build.mjs, the words keep to the cap line and baseline of LACHIN). Footer: the same logo, small (150 px), in the middle of the page at the very bottom, no copyright line; contact on the left, social links on the right margin.
- Home opening: the photographs from `src/opening` change by themselves (`OPEN` in build.mjs), with a slow camera and three lines, one per column. Lachin's rule: nothing to click there, no links, buttons or captions. Upright photographs: `three` = side by side on wide screens, `tall` = alone on phones.
- About page (2026-12-28, Lachin's correction): portrait in 6 columns, static, nothing ever replaces it and it is never retouched; "Who are we?" in Light, one sentence in Medium (Lachin's wording: "We are an interior design & visualisation studio in Baku."); no table of facts or tools. Under it four short paragraphs, then awards and media as four pictures in one row (`src/press`, `im` in `RECOGNITION`; the TV picture is a frame of Lachin's own interview). Wangan's About is a reference for proof instead of praise, never a layout to copy. The Corona Renderer line was removed at Lachin's request. Home comparison: Villa 143 (render, on site) and the Sumgayit kitchen; the marble living room was removed there.
- Services page (2026-12-28, chosen by Lachin): one quiet row per service (photograph, name with a sentence, what you receive), five rows: Interior design, Architectural renders, Product visuals, Real-time interactive technology, 360° virtual reality. No Custom furniture row or wording (Lachin removed it). The two-halves version was tried and rejected as too simple; its backup is not in the repo. Write "residential apartments, private homes", not "homes"; "worldwide", not "abroad". Services says what we do, not who Lachin is or that there is a team.
- The rules `.mod`, `.tile`, `.s4`–`.s12`, `.bar` in style.css carry every page. After editing the CSS with a script, check that they are still there.
- A click on a project photo opens the viewer: photo, room name (`ROOMS` in content.mjs), project text and facts.
- Copy: short, factual, calm. No "luxury", "unique", "best", no exclamation marks. British spelling. Units m².
- Credits: "Design: LACHIN INTERIORS / Lead designer: Lachin Guluyev" for own interiors, "Visualisation: Lachin Guluyev" for work where only the images are his.

## Files
- `index.html` in the root only forwards to `site/index.html` for local viewing.
- `src/content.mjs` all text (EN, DE, AZ) and project data. `ROWS` in `tools/build.mjs` = order and columns of the index.
- `tools/build.mjs` writes `site/*.html`, `site/de/`, `site/az/`, sitemap, vercel.json. `--prod` writes clean URLs for Vercel.
- `tools/build_images.py [slug]` originals from PROJECT1 to WebP, crops old marks, aligns the compare pairs. Writes `src/images.json`.
- `tools/build_video.sh` trims the films. `tools/build_brand.py` favicon and share images. `tools/build_font.py` Jost plus Ə ə (Jost has no schwa).
- `site/css/style.css`, `site/js/main.js` are edited by hand. Never edit `site/**/*.html`.

## Add a project
1. Put originals in `../PROJECT1/assets/images/<folder>` or another folder and add them to `IMG` in `tools/build_images.py` (crop any mark).
2. Add the object to `PROJECTS` in `src/content.mjs`, all three languages. `cat`: main category and part keys. `open`: photo for the first screen, or null with `first` or `video`. `grid`: photos in order as image:columns; every row adds up to 12, the build stops otherwise. Add the cover to `ROWS` in build.mjs, again in rows of 12.
3. Add `wall` (a colour sampled from the render) and the room names in `ROOMS`.
4. `python tools/build_images.py <id> && node tools/build.mjs && python tools/build_brand.py`

## Going live (only on request)
`node tools/build.mjs --prod`, then the content of `site/` replaces the site files in PROJECT1. Project URLs are the same as today; `vercel.json` redirects /about, /course, /project. The contact form sends only on lachinguluyev.com. The 360 tour is the Kuula collection 7djzH (Armoni Residence), set as `TOUR` in build.mjs. Do not upload `versiya-1/`.

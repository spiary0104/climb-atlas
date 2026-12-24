'use strict';
// Final-stage UX follow-ups (audit 2026-10-03): nearest-first list, the photos chip rule, first-visit orientation, Nearby
// rows, START for a signed-out visitor.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
globalThis.window = globalThis.window || {};
globalThis.window.matchMedia = () => ({ matches: false });
const page = import('../js/modules/page-html.js');
const listHtml = import('../js/modules/list-html.js');

test('list: nearest first by default, to the visitor when located and to the area centre otherwise (never alphabetical by default)', () => {
  const src = read('js/modules/list.js');
  assert.match(src, /export const effectiveSort = \(\) => appState\.sortBy \|\| 'distance';/);
  assert.match(src, /if\(appState\.userLocation\) return appState\.userLocation;/);
  assert.match(src, /b\.east < b\.west \? b\.east \+ 360 : b\.east/, 'the centre works across the antimeridian');
  assert.match(src, /appState\.userLocation \? 'sort\.nearYou' : 'sort\.nearCentre'/);
  assert.ok(!/option\[value="distance"\]'\)\.hidden = !appState\.userLocation/.test(src), 'the option is no longer hidden until located');
});

test('filters: "Has photos" is offered only once 5% of gyms have a photo, and stays while it is on', () => {
  const src = read('js/modules/filters.js');
  assert.match(src, /export const PHOTO_FILTER_MIN = 0\.05;/);
  assert.match(src, /const photosHidden = !appState\.showPhotosOnly && photoShare\(\) < PHOTO_FILTER_MIN;/);
  assert.match(read('index.html'), /<fieldset class="filter-section" id="filterSheetPhotos">/);
});

test('first-visit card: deer, title, text, city search, an About link and a dismiss button; once per device', async () => {
  const { introHtml } = await listHtml;
  const html = introHtml();
  assert.match(html, /^<img class="mascot mascot--spot" src="assets\/mascot\/wave-badge\.svg" alt=""/);
  assert.match(html, /<h2 class="explore-intro-title">Find a climbing gym wherever you travel<\/h2>/);
  assert.match(html, /<strong>Bouldeer<\/strong> maps thousands of bouldering and climbing gyms in 80\+ countries\. Check in where you climb to collect passport stamps\./);
  assert.match(html, /<button type="button" class="btn btn-primary explore-intro-search" data-intro-search>.*Search a city<\/button>/);
  assert.match(read('js/modules/list.js'), /classList\.toggle\('is-plain', show\)/, 'the backpacker replaces the card\'s deer and button (one character per screen)');
  assert.match(read('js/modules/explore.js'), /if\(action === 'open-search'\)\{ openSearch\(\); return; \}/, 'opens search without touching filters or the URL (works before the gyms load)');
  assert.match(html, /href="\/about"/); assert.match(html, /data-intro-close aria-label="Dismiss"/);
  assert.ok(!/mascot/.test(read('js/modules/list-html.js')), 'the art comes from brand.js only');
  const src = read('js/modules/list.js');
  assert.match(src, /export const INTRO_KEY = 'bouldeer_intro_seen';/);
  assert.match(src, /export function initList\(callbacks\)\{\r?\n  renderIntro\(\);/, 'rendered at start-up, before the data (no layout shift when the gyms arrive)');
  assert.ok(!/renderIntro\(\);\r?\n  renderFeatured/.test(src), 'not inserted on the first data render');
  assert.match(src, /seen = localStorage\.getItem\(INTRO_KEY\) === '1';/);
  // Seen means seen: the flag is set when Explore is on screen (or when it next becomes so), not on a first visit that lands
  // on a shared gym page with Explore hidden behind it.
  assert.match(src, /if\(explore && !explore\.hidden\) markSeen\(\);/);
  assert.match(src, /mo\.observe\(explore, \{ attributes: true, attributeFilter: \['hidden'\] \}\)/);
  assert.ok(!/getItem\(INTRO_KEY\) === '1'; localStorage\.setItem/.test(src), 'no longer marked seen on read');
  assert.match(read('index.html'), /<div class="explore-intro" id="exploreIntro" hidden><\/div>/);
});

test('gym page: Nearby is dense rows while no nearby gym has a photo, photo cards once one does', async () => {
  const { gymPageHtml } = await page;
  const g = { id: 'a', name: 'A', suburb: 'S', state: 'NSW', country: 'AU', lat: 0, lng: 0, types: [] };
  const n = (id, photo) => ({ g: { ...g, id, name: 'Gym ' + id, photo }, ctx: { href: '/gym/' + id, region: 'NSW', distance: '1 km away' } });
  const rows = gymPageHtml(g, { nearby: [n('b'), n('c')] });
  assert.match(rows, /<div class="page-list nearby-list"><a class="page-row"/); assert.ok(!/card-strip/.test(rows));
  assert.match(rows, /1 km away/, 'distance stays visible in rows');
  const cards = gymPageHtml(g, { nearby: [n('b', 'https://example.com/p.jpg'), n('c')] });
  assert.match(cards, /<div class="card-strip">/);
});

test('START: a signed-out visitor is told what check-in is and offered sign-in; the signed-in actions are separate', () => {
  const html = read('index.html'), src = read('js/modules/checkin.js');
  assert.match(html, /<p class="sub" id="startSignedOut" hidden data-i18n="start.intro">Check in at a gym to collect a stamp in your passport/);
  assert.match(html, /id="startSignedOutActions" hidden><button type="button" class="btn btn-secondary btn-block" data-start-action="signin" data-i18n="auth.signInToStart">Sign in to start<\/button>/);
  assert.match(src, /\$\('startSignedOut'\)\.hidden = \$\('startSignedOutActions'\)\.hidden = signedIn;/);
  assert.match(src, /if\(btn\.dataset\.startAction === 'signin'\) openAuthModal\(\);/);
  assert.ok(!/mark spots as climbed/.test(html), 'sign-in copy says gyms, and names check-ins');
  assert.match(read('css/base.css'), /^\[hidden\]\{display:none !important;\}$/m, 'the hidden action group really hides (.start-actions is display:flex; the global [hidden] rule wins)');
});

test('search: Enter on a query that names a place exactly goes to that place; other text stays a name search', () => {
  const src = read('js/modules/search.js');
  assert.match(src, /const exact = results\.find\(r => r && r\.kind && r\.kind !== 'gym' && fold\(r\.label \|\| ''\) === fold\(text\)\);/);
  assert.match(src, /if\(exact\)\{ choose\(exact\); return; \}/);
  assert.match(src, /if\(mode === 'query'\) render\(\);/, 'results are current even when Enter beats the debounce');
});

test('metro pages use the shared place title (seo-meta.js), like country, region and suburb pages', () => {
  assert.match(read('js/modules/region-page.js'), /placeSeo\(\{ kind: 'city', name, within: regionName \+ ', ' \+ country, count: gyms\.length, tr: t \}\)\.title/);
  assert.match(read('js/modules/region-page.js'), /name = metroName\(metro\)/, 'the metro name follows the interface language');
});


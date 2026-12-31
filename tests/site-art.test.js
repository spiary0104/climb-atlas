// Badges, illustrated city stamps, empty-screen deer and the About video (2026-12-24).   node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
globalThis.window = globalThis.window || {};
globalThis.window.matchMedia = globalThis.window.matchMedia || (() => ({ matches: false }));
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const count = (s, re) => (s.match(re) || []).length;

test('every art name builds a path to a file that exists; unknown names never do', async () => {
  const { emptyArt, milestoneArt, companionArt, cityStamp } = await import('../js/modules/brand.js');
  const files = ['results', 'area', 'offline', 'error'].map(k => emptyArt(k))
    .concat(['first', 'abroad', 'country', 'grade', 'gyms-bronze', 'gyms-silver', 'gyms-gold'].map(milestoneArt), companionArt('highfive'))
    .map(h => /src="(assets\/mascot\/[a-z-]+\.svg)" alt=""/.exec(h)[1]);
  const { METROS } = await import('../js/modules/metros.js');
  const cities = METROS.map(m => [m, cityStamp(m.country + ':' + m.slug)]).concat([['HK', cityStamp('HK:hong-kong')]]).filter(x => x[1]);
  assert.equal(cities.length, 13, 'all stamps are keyed to a real metro (Hong Kong to its country)');
  for (const f of files.concat(cities.map(([, c]) => `assets/mascot/${c.file}.svg`))) {
    const svg = read(f);
    assert.match(svg, /^<svg[^>]*viewBox="[-0-9. ]+"/, f);
    assert.ok(!/<script|\son[a-z]+=|javascript:|href=|<image|<foreignObject/i.test(svg), f + ' is plain vector shapes');
    assert.ok(svg.length < 120000, f + ' stays small');
  }
  for (const [, c] of cities) assert.ok(read(`assets/mascot/${c.file}.svg`).includes(`viewBox="${c.view.join(' ')}"`), c.file + ': placed by its own viewBox');
  assert.equal(emptyArt('constructor'), ''); assert.equal(cityStamp('toString'), null);
  assert.match(milestoneArt('constructor'), /badge-first-check-in/);
});

test('empty screens: one deer each, none when another is already on screen', async () => {
  const { emptyHtml, offlineBannerHtml } = await import('../js/modules/list-html.js');
  const { notFoundHtml } = await import('../js/modules/page-html.js');
  assert.match(emptyHtml('search', '<b>'), /empty-no-results/); assert.ok(!/<b>/.test(emptyHtml('search', '<b>')));
  assert.match(emptyHtml('filters'), /empty-no-results/); assert.match(emptyHtml('area'), /empty-no-gyms-in-view/);
  for (const k of ['search', 'filters', 'area']) { assert.equal(count(emptyHtml(k), /<img/g), 1, k); assert.equal(count(emptyHtml(k, '', { art: false }), /<img/g), 0, k); }
  assert.match(offlineBannerHtml(), /empty-offline/); assert.match(notFoundHtml('gym'), /empty-error/);
  assert.match(read('js/modules/list.js'), /art: !appState\.usingFallback && !!\$\('exploreFirstRun'\)\.hidden/);
  assert.match(read('404.html'), /\/assets\/mascot\/empty-error\.svg/);
  for (const f of ['empty-offline', 'empty-error']) assert.match(read('sw.js'), new RegExp(`'assets/mascot/${f}\\.svg'`), f + ' is there without a connection');
});

test('city stamps: metro suburbs get the art, everyone else the ring stamp; names are escaped and fit', async () => {
  const { stamps } = await import('../js/modules/passport.js');
  const { cityStampSvg } = await import('../js/modules/stamp-html.js');
  const gym = (id, country, state, suburb, lat, lng) => [id, { id, name: id, country, state, suburb, lat, lng }];
  const byId = new Map([gym('a', 'JP', 'TOKYO', 'Shinjuku', 35.69, 139.70), gym('b', 'AU', 'VIC', 'Melbourne', -37.81, 144.96), gym('c', 'CA', 'ON', 'London', 42.98, -81.25), gym('d', 'HK', 'HONG_KONG', 'Kwun Tong', 22.31, 114.22)]);
  const got = stamps([...byId.keys()].map((id, i) => ({ id: 'k' + i, spot_id: id, checked_at: `2026-12-0${i + 1}T00:00:00Z` })), byId);
  const by = Object.fromEntries(got.map(s => [s.city, s.metro]));
  assert.equal(by.Shinjuku, 'JP:tokyo'); assert.equal(by['Kwun Tong'], 'HK:hong-kong'); assert.notEqual(by.London, 'GB:london', 'London, Ontario is not London');
  const art = cityStampSvg({ title: 'Shinjuku', date: '2026-12-01', seed: 'x', metro: 'JP:tokyo' });
  assert.match(art, /stamp-tokyo\.svg/); assert.match(art, />SHINJUKU</); assert.match(art, /role="img" aria-label="[^"]*Shinjuku/);
  assert.match(cityStampSvg({ title: 'Melbourne', date: '2026-12-01', seed: 'x', metro: by.Melbourne }), /stamp-head\.svg/);
  assert.ok(!/<script/.test(cityStampSvg({ title: '<script>', date: 'x', seed: '"', metro: 'DE:berlin' })));
  const size = s => Number(/class="stamp-name"[^>]*font-size="([\d.]+)"/.exec(s)[1]);
  assert.ok(size(cityStampSvg({ title: 'A very long suburb name', metro: 'JP:tokyo' })) < size(art), 'a long name shrinks');
});

test('gym badges: bronze from 5, silver from 25, gold from 50', async () => {
  const { milestonesFor } = await import('../js/modules/passport.js');
  const pose = n => {
    const byId = new Map(Array.from({ length: n }, (_, i) => ['g' + i, { id: 'g' + i, name: 'G' + i, country: 'AU', state: 'NSW', suburb: 'S' }]));
    const all = [...byId.keys()].map((id, i) => ({ id: 'c' + i, spot_id: id, checked_at: new Date(Date.UTC(2026, 0, 1 + i)).toISOString() }));
    return milestonesFor(all, all[n - 1], byId, { home: 'AU' }).map(m => m.pose);
  };
  for (const [n, p] of [[5, 'gyms-bronze'], [20, 'gyms-bronze'], [25, 'gyms-silver'], [45, 'gyms-silver'], [50, 'gyms-gold']]) assert.deepEqual(pose(n), [p], String(n));
});

test('About video: in every language, muted, with controls, nothing preloaded; other pages have none', () => {
  const { LANGS, load } = require('../scripts/build-static-pages.js');
  for (const l of LANGS) {
    const html = read(path.join(l.prefix, 'about.html'));
    assert.match(html, /<video id="aboutVideo" controls muted playsinline preload="none"/, l.code); assert.ok(!/autoplay/.test(html), l.code);
    assert.ok(load(l.code).about.videoLabel.length > 10, l.code);
    assert.ok(!/<video/.test(read(path.join(l.prefix, 'privacy.html'))), l.code);
  }
  assert.ok(!/assets\/video/.test(read('index.html')), 'the map never loads it');
  assert.ok(fs.statSync(path.join(ROOT, 'assets/video/bouldeer-hero-720.mp4')).size < 4e6);
});

function runVideo({ reduce = false, saveData = false, refuse = false } = {}) {
  let plays = 0, observe = null;
  const video = { play() { plays++; return refuse ? Promise.reject(new Error('NotAllowedError')) : Promise.resolve(); } };
  class IntersectionObserver { constructor(cb) { observe = cb; } observe() {} disconnect() {} }
  const window = { matchMedia: () => ({ matches: reduce }), IntersectionObserver };
  vm.runInNewContext(read('js/about-video.js'), { window, navigator: { connection: { saveData } }, document: { getElementById: () => video }, IntersectionObserver });
  if (observe) { observe([{ isIntersecting: false }]); assert.equal(plays, 0, 'not before it is in view'); observe([{ isIntersecting: true }]); }
  return { plays, muted: video.muted };
}
test('About video: plays muted once in view; never for reduced motion or data saving', () => {
  assert.deepEqual(runVideo(), { plays: 1, muted: true });
  assert.equal(runVideo({ refuse: true }).plays, 1, 'a refused autoplay is caught');
  assert.equal(runVideo({ reduce: true }).plays, 0); assert.equal(runVideo({ saveData: true }).plays, 0);
});

test('side wall: a small seamless tile beside Regions, Log and Me only, on wide screens (DESIGN.md 13C)', () => {
  const svg = read('assets/art/side-wall.svg');
  assert.match(svg, /^<svg[^>]*viewBox="0 0 900 900"/);
  assert.ok(!/<script|href=|<image|<foreignObject/i.test(svg) && svg.length < 60000);
  const css = read('css/page.css');
  const block = /@media \(min-width:1280px\)\{\n([\s\S]*?)\n\}/.exec(css.split('\r\n').join('\n'));
  assert.ok(block, 'the wall is limited to wide screens');
  const [wall, column] = block[1].split('\n');
  for (const r of [wall, column]) assert.deepEqual(r.match(/data-area="[a-z]+"/g), ['data-area="regions"', 'data-area="log"', 'data-area="me"']);
  assert.match(wall, /\.page-view\{background:[^}]*assets\/art\/side-wall\.svg/);
  assert.match(column, /\.page-view > \.page\{min-height:100%;background:var\(--color-surface-canvas\)/, 'text sits on plain paper');
  assert.match(read('js/modules/router.js'), /dataset\.area = AREA\[current\.name\] \|\| ''/);
});

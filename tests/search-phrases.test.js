// Search the way people type: phrases ("climbing gym chengdu") and a city's name in any language ("도쿄"), against the
// real gym list the app ships for offline use.   node --test "tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
globalThis.window = globalThis.window || {};
globalThis.window.matchMedia = globalThis.window.matchMedia || (() => ({ matches: false }));

const ROOT = path.join(__dirname, '..');
const mods = (async () => {
  const [S, P, M, C, L] = await Promise.all(['search-index', 'search-phrases', 'metros', 'constants', 'region-label'].map(f => import(`../js/modules/${f}.js`)));
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/spots-fallback.json'), 'utf8'));
  const spots = Array.isArray(raw) ? raw : raw.spots || raw.gyms;
  const idx = S.buildSearchIndex(spots, { countryLabels: C.COUNTRY_LABELS, countryAlt: C.countryEnglish, stateLabel: L.stateLabel, stateLabelEn: L.stateLabelEn });
  return { S, P, M, idx, q: text => S.querySearchIndex(idx, text) };
})();

// what someone types -> the place Enter opens (and that is shown among the results)
const QUERIES = {
  'climbing gym chengdu': 'CN:CHENGDU:~chengdu', 'Chengdu climbing gym': 'CN:CHENGDU:~chengdu', 'chengdu china': 'CN:CHENGDU:~chengdu',
  'bouldering tokyo': 'JP:TOKYO:~tokyo', 'bouldering in Tokyo': 'JP:TOKYO:~tokyo', 'climbing gyms in japan': 'JP',
  'best climbing gym in london': 'GB:ENGLAND:~london', 'rock climbing london': 'GB:ENGLAND:~london', 'indoor climbing sydney': 'AU:NSW:~sydney',
  'climbing the hague': 'NL:ZUID_HOLLAND:~the-hague', 'climbing wall new york': 'US:NY:~new-york', 'climbing nyc': 'US:NY:~new-york',
  'climbing gym yokohama': 'JP:KANAGAWA', 'climbing uk': 'GB',
  'Boulderhalle Berlin': 'DE:BERLIN:~berlin', 'kletterhalle münchen': 'DE:BAYERN:~munich', "salle d'escalade à Paris": 'FR:ILE_DE_FRANCE:~paris',
  'rocódromo en Madrid': 'ES:MADRID:~madrid', 'academia de escalada São Paulo': 'BR:SAO_PAULO:~sao-paulo', 'Londres': 'GB:ENGLAND:~london',
  '도쿄': 'JP:TOKYO:~tokyo', '도쿄 클라이밍': 'JP:TOKYO:~tokyo', '서울 클라이밍장': 'KR:SEOUL:~seoul', '서울시': 'KR:SEOUL:~seoul', '런던': 'GB:ENGLAND:~london',
  '東京 ボルダリング': 'JP:TOKYO:~tokyo', '東京ボルダリング': 'JP:TOKYO:~tokyo', '東京のボルダリングジム': 'JP:TOKYO:~tokyo', '名古屋': 'JP:AICHI', '札幌': 'JP:HOKKAIDO', '福岡': 'JP:FUKUOKA',
  '成都攀岩': 'CN:CHENGDU:~chengdu', '成都 攀岩馆': 'CN:CHENGDU:~chengdu', '成都市': 'CN:CHENGDU:~chengdu', '东京': 'JP:TOKYO:~tokyo', '首爾': 'KR:SEOUL:~seoul',
  '臺北 攀岩': 'TW:TAIPEI:~taipei', '高雄': 'TW:KAOHSIUNG', '香港 攀岩': 'HK', 'Москва': 'RU:MOSKVA:~moscow', 'กรุงเทพ': 'TH:BANGKOK:~bangkok',
};
test('search: ' + Object.keys(QUERIES).length + ' real queries each find their place', async () => {
  const { q } = await mods;
  for(const [text, key] of Object.entries(QUERIES)){
    const r = q(text);
    assert.equal(r.exact && r.exact.key, key, text);
    assert.ok([...r.city, ...r.region, ...r.country].includes(r.exact), text + ': shown');
  }
});

test('search: every curated city is found by its name in every interface language', async () => {
  const { q, M, idx } = await mods;
  const present = new Set(idx.places.filter(e => e.metro).map(e => e.key));
  for(const l of ['zh-CN', 'zh-TW', 'ja', 'ko', 'de', 'fr', 'es', 'pt-BR']){
    const names = (await import(`../js/modules/places-${l}.js`)).default.metros;
    for(const m of M.METROS){
      const name = names[m.country + ':' + m.slug], key = M.metroKey(m);
      if(name && present.has(key)) assert.ok(q(name).city.some(e => e.key === key), `${l}: ${name} finds ${m.name}`);
    }
  }
});

test('search: gyms with these words in their name still come first, and Enter keeps a gym\'s own name', async () => {
  const { S, q } = await mods;
  assert.match(q('the climbing hangar').gym[0].label, /^The Climbing Hangar/);
  assert.ok(q('climbing gym chengdu').gym.slice(0, 3).every(e => /climbing gym/i.test(e.label)), 'all typed words first');
  assert.equal(q('climbing gym chengdu').gym.length, S.GROUP_LIMITS.gym, 'then other gyms of the place');
  const g = { id: 'x', name: 'Climb London', country: 'GB', state: 'ENGLAND', suburb: 'Hackney', lat: 51.5, lng: -0.1 };
  const idx = S.buildSearchIndex([g]);
  assert.equal(S.querySearchIndex(idx, 'climb london').exact, null, 'a gym is called exactly this');
  assert.equal(S.querySearchIndex(idx, 'climbing london').exact.metro, 'london');
});

test('search: generic words alone and half-typed phrases name no place', async () => {
  const { q } = await mods;
  for(const text of ['climbing', 'climbing gym', 'bouldering', 'climbing gym in', 'climbing gym near me', 'gym', '攀岩', 'ボルダリング', '']){
    const r = q(text);
    assert.equal(r.exact, null, text);
    assert.equal(r.city.length + r.region.length + r.country.length, 0, text);
  }
  assert.ok(q('boulder').city.some(e => /^Boulder$/.test(e.label)), 'Boulder, Colorado is still a city');
  assert.ok(q('climbing gym boulder').city.some(e => /^Boulder$/.test(e.label)));
});

test('phraseCores: takes out generic words, keeps names whole', async () => {
  const { P: { phraseCores } } = await mods;
  assert.deepEqual(phraseCores('chengdu'), []);
  assert.deepEqual(phraseCores('climbing gym'), []);
  assert.deepEqual(phraseCores('bouldering in tokyo'), ['in tokyo', 'tokyo']);
  assert.ok(phraseCores('climbing in Rio de Janeiro').includes('rio de janeiro'));
  assert.ok(phraseCores('boulder berlin').includes('berlin'));
  assert.ok(phraseCores('成都攀岩馆').includes('成都'));
});

test('search-names.js is up to date (node scripts/build-search-names.js)', async () => {
  const { build, OUT } = require('../scripts/build-search-names.js');
  assert.equal(fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n'), await build());
});

test('Regions search: a curated city links to its own page, not to /undefined', async () => {
  const { q, M } = await mods;
  const { metroPath } = await import('../js/modules/slug.js');
  const e = q('tokyo').city[0], metro = M.metroByKey(e.key);
  assert.equal(metroPath({ country: e.country, state: e.state, slug: e.metro }), metroPath(metro));
  assert.match(fs.readFileSync(path.join(ROOT, 'js/modules/region-page.js'), 'utf8'), /e\.metro \? metroPath\(\{ country: e\.country, state: e\.state, slug: e\.metro \}\)/);
});

test('empty search: every suggested city exists in the gym list, and its own-script name finds it', async () => {
  const { S, idx, q } = await mods;
  const src = fs.readFileSync(path.join(ROOT, 'js/modules/search.js'), 'utf8');
  const cities = [...src.matchAll(/\{ key: '([^']+)'(?:, local: '([^']+)')? \}/g)];
  assert.equal(cities.length, 6);
  for(const [, key, local] of cities){
    const e = S.findPlace(idx, key);
    assert.ok(e && e.count >= 20, key + ' has plenty of gyms');
    if(local) assert.equal(q(local).exact, e, local);
  }
});

test('search: a region is left out beside the city that covers it, and only then', async () => {
  const { S, idx, q } = await mods;
  const regions = text => q(text).region.map(e => e.key);
  // the city holds every gym of the region, or nearly every one under the same name
  for(const [text, key] of [['chengdu', 'CN:CHENGDU'], ['成都', 'CN:CHENGDU'], ['climbing gym chengdu', 'CN:CHENGDU'], ['tokyo', 'JP:TOKYO'], ['shanghai', 'CN:SHANGHAI'], ['berlin', 'DE:BERLIN'], ['서울', 'KR:SEOUL']]){
    assert.ok(q(text).city[0].metro, text + ': the city');
    assert.ok(!regions(text).includes(key), text + ': no second row');
    assert.ok(S.findPlace(idx, key), key + ': old links still open');
  }
  // a bigger place keeps its row, and so does a region typed by its own name
  for(const [text, key] of [['paris', 'FR:ILE_DE_FRANCE'], ['new york', 'US:NY'], ['nsw', 'AU:NSW'], ['vic', 'AU:VIC'], ['wa', 'AU:WA'], ['東京都', 'JP:TOKYO'], ['yokohama', 'JP:KANAGAWA']])
    assert.ok(regions(text).includes(key), text + ': keeps ' + key);
});

test('search: same name but clearly fewer gyms in the city: both are shown', async () => {
  const { S } = await mods;
  const at = (id, lat) => ({ id, name: 'Gym ' + id, country: 'CN', state: 'CHENGDU', suburb: '', lat, lng: 104.0668 });
  const near = n => Array.from({ length: n }, (_, i) => at('n' + i, 30.5728)), far = n => Array.from({ length: n }, (_, i) => at('f' + i, 32.5));
  const count = spots => S.querySearchIndex(S.buildSearchIndex(spots), 'chengdu').region.length;
  assert.equal(count([...near(9), ...far(1)]), 0);
  assert.equal(count([...near(8), ...far(2)]), 1);
});

test('search: Australian states are found by their full name, and no region is left with only an abbreviation', async () => {
  const { q } = await mods;
  const { REGION_FULL_NAMES } = await import('../js/modules/place-names.js');
  const { STATES_BY_COUNTRY } = await import('../js/modules/regions.js');
  for(const [c, list] of Object.entries(STATES_BY_COUNTRY)) for(const [code, label] of list)
    if(label === code && /^[A-Z]{2,4}$/.test(code)) assert.ok(REGION_FULL_NAMES[c + ':' + code], c + ':' + code + ' needs a full name');
  for(const [text, key] of [['New South Wales', 'AU:NSW'], ['climbing gyms in queensland', 'AU:QLD'], ['western australia', 'AU:WA'], ['south australia', 'AU:SA'], ['victoria', 'AU:VIC'], ['Neusüdwales', 'AU:NSW'], ['climbing gym canberra', 'AU:ACT']]){
    const r = q(text);
    assert.equal(r.exact && r.exact.key, key, text);
    assert.ok(r.region.some(e => e.key === key), text);
  }
  assert.equal(q('new south wales').region[0].label, 'NSW');
  assert.equal(q('new south wales').region[0].secondary, 'New South Wales · Australia');
  assert.equal(q('sydney new south wales').exact.metro, 'sydney');
  // the abbreviations, and places whose name is part of a state's, are as before
  assert.ok(q('nsw').region.some(e => e.key === 'AU:NSW'));
  assert.equal(q('wales').exact.key, 'GB:WALES'); assert.equal(q('wales').region[0].key, 'GB:WALES');
  assert.equal(q('australia').exact.key, 'AU');
});

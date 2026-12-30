// Search index (DESIGN.md sec. 9): one index over gyms, cities, regions and countries. Pure (no DOM), built once after the
// spots load and rebuilt when they change; queried on every keystroke (debounced in search.js).
//   Cities: the curated metros (metros.js: "Sydney" = every gym within its radius, key "AU:NSW:~sydney") first, then suburbs
//   grouped by country + region (the data has no city field, so the remaining suburbs stand in for cities, sec. 9.1). A suburb
//   that is only the metro's own name ("Sydney" in NSW) stays resolvable by its old key but is hidden from results.
//   Matching: case- and diacritic-insensitive, prefix on word starts, every query word must match; codes ("NSW", "JP") and
//   a metro's aliases ("Wien") too, and a city's name in every interface language (search-names.js: "도쿄", "Londres").
//   Phrases: "climbing gym chengdu" is searched as typed and without the words that only mean "climbing gym"
//   (search-phrases.js); a place may be followed by where it is ("paris france").
import { fold, wordStarts } from './geo.js';
import { isMetroName, metroKey, metroOf } from './metros.js';
import { CITY_EXTRA_NAMES, CN_CITY_NAMES, COUNTRY_NAMES, REGION_FULL_NAMES } from './place-names.js';
import { METRO_NAMES, REGION_NAMES } from './search-names.js';
import { normalize, phraseCores } from './search-phrases.js';

// Chinese and Japanese names have no spaces between words, so every position in a run of CJK characters is a word start
// ("攀岩" finds 香蕉攀岩(上地店)). Other scripts in the local name split on word boundaries as usual.
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
export function cjkStarts(s){
  const out = [];
  for(const w of wordStarts(s)){
    out.push(w);
    const chars = [...w];
    for(let i = 1; i < chars.length; i++) if(CJK.test(chars[i])) out.push(chars.slice(i).join(''));
  }
  return out;
}

// A region's result only repeats its city ("Chengdu" twice) when the city holds all of the region's gyms, or has the same
// name and at least this share of them. "Île-de-France" beside "Paris" is a bigger place and stays.
export const SAME_PLACE_SHARE = 0.85;

export const GROUP_LIMITS = Object.freeze({ city: 5, region: 3, country: 2, gym: 8 });

function extend(b, g){
  if(!b) return { west: g.lng, south: g.lat, east: g.lng, north: g.lat };
  b.west = Math.min(b.west, g.lng); b.east = Math.max(b.east, g.lng);
  b.south = Math.min(b.south, g.lat); b.north = Math.max(b.north, g.lat);
  return b;
}

// Place keys double as the ?place= URL value and the filter key: "AU", "AU:NSW", "AU:NSW:Marrickville".
export const placeKey = (country, state, suburb) => [country, state, suburb].filter(v => v != null && v !== '').join(':');

// stateLabel / metroName: names in the interface language; stateLabelEn: the English region name, so "tokyo" still finds
// 東京都 (and the reverse), as countryAlt does for countries.
export function buildSearchIndex(spots, { countryLabels = {}, countryAlt = () => '', stateLabel = (c, s) => s, stateLabelEn = null, metroName = m => m.name, localFirst = () => false } = {}){
  const countries = new Map(), regions = new Map(), cities = new Map(), metros = new Map(), gyms = [];
  const secondaryOf = (region, country) => region === country ? country : region + ' · ' + country;
  for(const g of spots){
    if(!g || !Number.isFinite(g.lat) || !Number.isFinite(g.lng)) continue;
    const ck = placeKey(g.country), rk = placeKey(g.country, g.state), sk = placeKey(g.country, g.state, (g.suburb || '').trim());
    const country = countryLabels[g.country] || g.country, region = stateLabel(g.country, g.state) || g.state;
    // countryAlt: the English name, so "china" still finds the country while its label is 中国 (and vice versa for the code)
    const alt = countryAlt(g.country);
    if(!countries.has(ck)) countries.set(ck, { kind: 'country', key: ck, label: country, secondary: '', codes: [fold(g.country), ...(alt && fold(alt) !== fold(country) ? [fold(alt)] : [])], alt: alt || '', count: 0, bounds: null, country: g.country });
    const regionEn = !regions.has(rk) && stateLabelEn ? stateLabelEn(g.country, g.state) : '', regionAlt = regionEn && regionEn !== region ? regionEn : '';
    if(!regions.has(rk)) regions.set(rk, { kind: 'region', key: rk, label: region, secondary: country, codes: [fold(g.state), ...(regionAlt ? [fold(regionAlt)] : [])], alt: regionAlt, count: 0, bounds: null, country: g.country, state: g.state });
    const metro = metroOf(g);
    if(metro && !metros.has(metro)){
      const mRegion = stateLabel(metro.country, metro.state) || metro.state;
      const mLabel = metroName(metro);   // the English name stays searchable as an alias
      metros.set(metro, { kind: 'city', key: metroKey(metro), label: mLabel, secondary: secondaryOf(mRegion, country), codes: [...(metro.aliases || []), ...(mLabel !== metro.name ? [metro.name] : [])].map(fold),
        count: 0, bounds: null, country: metro.country, state: metro.state, metro: metro.slug });
    }
    if(g.suburb && !cities.has(sk)) cities.set(sk, { kind: 'city', key: sk, label: g.suburb.trim(), secondary: secondaryOf(region, country), codes: [], count: 0, bounds: null, country: g.country, state: g.state,
      hidden: !!metro && isMetroName(metro, g.suburb) });
    for(const e of [countries.get(ck), regions.get(rk), cities.get(sk), metro && metros.get(metro)]){
      if(!e) continue;
      e.count++; e.bounds = extend(e.bounds, g);
    }
    if(metro && metro.state === g.state) metros.get(metro).inRegion = (metros.get(metro).inRegion || 0) + 1;
    // g.aliases (verified alternative names, migration 20261114000100) comes with the list query (LIST_COLUMNS).
    const aliases = Array.isArray(g.aliases) ? g.aliases.filter(a => typeof a === 'string').join(' ') : '';
    const other = g.name_local && String(g.name_local).trim() !== String(g.name || '').trim() ? String(g.name_local).trim() : '';
    const swap = !!other && localFirst(g);   // the gym's own name leads (list-html localFirst); the English name goes second
    gyms.push({ kind: 'gym', key: g.id, id: g.id, label: swap ? other : g.name || '', secondary: [swap ? g.name : other, g.suburb, region].filter(Boolean).join(' · '),
      local: typeof g.name_local === 'string' ? g.name_local.trim() : '', aliases,
      words: [...wordStarts(g.name), ...wordStarts(g.suburb), ...wordStarts(g.address), ...cjkStarts(g.name_local), ...cjkStarts(aliases)], codes: [], count: 0, lat: g.lat, lng: g.lng });
  }
  const places = [...metros.values(), ...cities.values(), ...regions.values(), ...countries.values()];
  for(const e of places){
    // Native and Chinese names (place-names.js): a country by its own-language and Chinese names, a China city region by its
    // Chinese name, an Australian state by its full name. Exact match ranks like a code; CJK prefixes match at every character like gym names.
    const full = e.kind === 'region' ? REGION_FULL_NAMES[e.key] : null;
    if(full && e.label === e.state) e.secondary = full[0] + ' · ' + e.secondary;      // "NSW": New South Wales · Australia
    const extra = e.kind === 'country' ? COUNTRY_NAMES[e.country] : full ? full
      : e.kind === 'region' && e.country === 'CN' && CN_CITY_NAMES[e.state] ? [CN_CITY_NAMES[e.state]] : null;
    if(extra) for(const n of extra) e.codes.push(fold(n));
    const metroId = e.country + ':' + e.metro;
    const foreign = (e.metro ? [METRO_NAMES[metroId], ...(CITY_EXTRA_NAMES[metroId] || [])] : e.kind === 'region' ? [REGION_NAMES[e.key]] : [])
      .filter(Boolean).flatMap(n => n.split('|'));
    // names: what the place is called, whole (not its code: "in" is a word before it is India). Matched as whole names or
    // their beginning, never by a later word, so the "de" in "Ciudad de México" finds nothing.
    e.names = [...new Set([e.label, e.alt || '', ...(e.metro ? e.codes : []), ...(extra || []), ...foreign].map(normalize).filter(Boolean))];
    e.words = cjkStarts([e.label, e.alt || '', ...(e.metro ? e.codes : []), ...(extra || [])].join(' '));   // a metro's aliases match like its name
  }
  for(const e of gyms){ e.nameWords = [...wordStarts(e.label), ...cjkStarts(e.local), ...cjkStarts(e.aliases)]; delete e.aliases; delete e.local; }
  // Where a place is, for "paris france", "chengdu china", "東京 日本": its region's and country's names and codes.
  const byKey = new Map(places.map(e => [e.key, e]));
  for(const e of places){
    const around = e.kind === 'country' ? [] : [byKey.get(placeKey(e.country)), e.kind === 'city' && byKey.get(placeKey(e.country, e.state))].filter(Boolean);
    e.context = around.flatMap(a => [...a.codes, ...wordStarts(a.label), ...a.names.flatMap(n => n.split(' '))]);
  }
  for(const e of metros.values()){
    const region = byKey.get(placeKey(e.country, e.state)), share = region ? (e.inRegion || 0) / region.count : 0;
    delete e.inRegion;
    if(share === 1 || (share >= SAME_PLACE_SHARE && region.names.some(n => e.names.includes(n)))) region.sameAs = e;
  }
  return { places, gyms };
}

// Score an entry for the query words; 0 = no match. Exact label > label prefix > every word matches a word start.
function score(e, qWords, qFolded, words){
  if(e.codes.includes(qFolded)) return 5;
  const label = fold(e.label);
  if(label === qFolded) return 4;
  if(e.names){
    const typed = qWords.join(' ');
    if(e.names.includes(typed)) return 4;
    if(e.names.some(n => n.startsWith(typed))) return 3;
  }
  if(!qWords.every(q => words.some(w => w.startsWith(q)))){
    // the place, then where it is: the first word is its own, the others may be its region or country
    const own = q => words.some(w => w === q);
    return e.context && qWords.length > 1 && own(qWords[0]) && qWords.every(q => own(q) || e.context.includes(q)) ? 2 : 0;
  }
  if(label.startsWith(qFolded)) return 3;
  return e.nameWords && qWords.every(q => e.nameWords.some(w => w.startsWith(q))) ? 2 : 1;
}

const KINDS = ['city', 'region', 'country', 'gym'];

// Every match for one text, best first: { city: [[score, entry]], ... }.
function rank(index, text){
  const qFolded = fold(text).trim();
  const qWords = wordStarts(text);
  const ranked = { city: [], region: [], country: [], gym: [] };
  if(!qWords.length) return ranked;
  for(const e of index.places){
    if(e.hidden) continue;                          // a suburb that is only its metro's name: the metro is the result
    const s = score(e, qWords, qFolded, e.words);
    if(s) ranked[e.kind].push([e.metro ? s + 0.5 : s, e]);   // a metro outranks a suburb that matches equally well
  }
  for(const e of index.gyms){ const s = score(e, qWords, qFolded, e.words); if(s) ranked.gym.push([s, e]); }
  for(const kind of KINDS) ranked[kind].sort((a, b) => b[0] - a[0] || b[1].count - a[1].count || a[1].label.localeCompare(b[1].label));
  return ranked;
}
const anyPlace = r => r.city.length + r.region.length + r.country.length > 0;

// -> { city: [...], region: [...], country: [...], gym: [...], total, exact, core }
//   exact: the place the text names in full, with or without words like "climbing gym" ("bouldering in tokyo", "도쿄"), or
//          null; null too when a gym is called exactly that. Enter goes there.
//   core:  the text without those words when that is what found something, else '' (Enter filters by it when the text itself
//          finds nothing).
export function querySearchIndex(index, text){
  const out = { city: [], region: [], country: [], gym: [], total: 0, exact: null, core: '' };
  const typed = rank(index, text);
  let found = null;
  for(const core of phraseCores(text)){
    // one or two letters after "climbing gym" are not a place yet ("climbing gym in" is not India)
    const r = rank(index, core), usable = [...core].length > 2 || KINDS.some(k => r[k].some(([s]) => s >= 4));
    if(!usable || (!anyPlace(r) && (found || !r.gym.length))) continue;
    found = r; out.core = core;
    if(anyPlace(r)) break;
  }
  for(const kind of KINDS){
    const list = typed[kind].map(r => r[1]);
    if(found) for(const [, e] of found[kind]) if(!list.includes(e)) list.push(e);
    // a region is left out only beside the city that covers it: "WA" still finds Western Australia. Its key keeps working
    // (findPlace), so links, recent searches and region pages are unchanged.
    out[kind] = list.filter(e => !e.sameAs || !out.city.includes(e.sameAs)).slice(0, GROUP_LIMITS[kind]);
    out.total += out[kind].length;
  }
  const name = normalize(text);
  // Several places can share a name: a curated city first, then the one with the most gyms ("yokohama": the region with 29,
  // not the suburb with 1).
  const places = [...out.city, ...out.region, ...out.country].sort((a, b) => !!b.metro - !!a.metro || b.count - a.count);
  // "chengdu china", "東京 日本": the name, then where it is
  const within = (e, n) => (e.context || []).length && e.names.some(m => n.startsWith(m + ' ') && n.slice(m.length + 1).split(' ').every(w => e.context.includes(w)));
  const named = n => n && (places.find(e => e.names.includes(n)) || places.find(e => within(e, n)));
  out.exact = named(name) || (!typed.gym.some(([, e]) => normalize(e.label) === name) && named(out.core)) || null;
  return out;
}

// Does a gym belong to a place entry (the place filter)? Countries and regions by code, a suburb by its exact name, a metro
// by distance from its centre (metros.js), so "Sydney" includes every gym in the Sydney area whatever its suburb.
export function inPlace(g, place){
  if(!place) return true;
  if(g.country !== place.country) return false;
  if(place.kind === 'country') return true;
  if(place.metro){ const m = metroOf(g); return !!m && m.slug === place.metro; }
  if(g.state !== place.state) return false;
  return place.kind === 'region' || (g.suburb || '').trim() === place.label;
}

// Resolve a ?place= key back to its index entry (for back/forward and shared links).
export function findPlace(index, key){
  return index.places.find(e => e.key === key) || null;
}

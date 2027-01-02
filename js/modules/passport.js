// Passport rules (DESIGN.md sec. 11, 12.3): pure, no DOM, no appState; unit-tested in tests/passport.test.js.
//   stamps          one stamp per city ("city" = suburb until a city field exists, sec. 9.1), most recent first
//   passportStats   "11 gyms · 4 cities · 2 countries"
//   passportLine    the one sentence under a new stamp: "Your 11th visit here" / "Your first gym in Tokyo"
//   milestonesFor   first check-in, every 5th distinct gym, first gym in a new country (sec. 12.3)
//   newTopGrade     a new highest sent grade in the log, within one grade system
//   badges          the eight badges of the passport page, earned or not, worked out from the same data (sec. 11.3)
// A check-in row: {id, spot_id, checked_at, note}. spotById: Map id -> gym {id, name, suburb, state, country}.

import { t, tOrdinal } from './i18n.js';
import { metroOf } from './metros.js';

export const cityKey = g => [g.country || '', g.state || '', (g.suburb || '').trim().toLowerCase()].join(':');

// "11th" / "第11" (i18n.js tOrdinal: the language's own ordinal forms)
export const ordinal = n => tOrdinal('passport.ordinal', n);

// Check-ins joined to their gyms, oldest first; rows whose gym is unknown (deleted) are dropped.
function joined(checkins, spotById){
  return (checkins || [])
    .map(c => ({ c, g: spotById.get(c.spot_id) }))
    .filter(x => x.g)
    .sort((a, b) => String(a.c.checked_at).localeCompare(String(b.c.checked_at)));
}

// "JP:tokyo" for a gym inside a metro (metros.js), "HK:hong-kong" for all of Hong Kong (a city-state, so no metro), else '': picks the illustrated stamp (brand.js cityStamp).
const metroSlug = g => { const m = metroOf(g); return m ? m.country + ':' + m.slug : g.country === 'HK' ? 'HK:hong-kong' : ''; };
// Bronze, silver and gold badges for 5+, 25+ and 50+ gyms.
const COUNTRY_BADGE = 3;   // the globe badge needs a third country; the second earns the travelling one (so the sheet and the passport agree)
const gymsBadge = n => n >= 50 ? 'gyms-gold' : n >= 25 ? 'gyms-silver' : 'gyms-bronze';

// One stamp per city: {key, city, metro, state, country, gyms (distinct), visits, first, last, seed}; most recent first.
export function stamps(checkins, spotById){
  const by = new Map();
  for(const { c, g } of joined(checkins, spotById)){
    const key = cityKey(g);
    let s = by.get(key);
    if(!s){ s = { key, city: g.suburb || g.name, metro: metroSlug(g), state: g.state, country: g.country, gymIds: new Set(), visits: 0, first: c.checked_at, last: c.checked_at, seed: key }; by.set(key, s); }
    s.gymIds.add(g.id); s.visits++; s.last = c.checked_at;
  }
  return [...by.values()]
    .map(({ gymIds, ...s }) => ({ ...s, gyms: gymIds.size }))
    .sort((a, b) => String(b.last).localeCompare(String(a.last)));
}

export function passportStats(checkins, spotById){
  const rows = joined(checkins, spotById);
  return {
    gyms: new Set(rows.map(x => x.g.id)).size,
    cities: new Set(rows.map(x => cityKey(x.g))).size,
    countries: new Set(rows.map(x => x.g.country)).size,
  };
}

export const statsLine = s => [t('common.gymCount', { count: s.gyms }), t('place.cityCount', { count: s.cities }), t('regions.countryCount', { count: s.countries })].join(' · ');

// The sentence for the newest check-in (the last element once `all` includes it). countryName: code -> label.
export function passportLine(all, newest, spotById, countryName = c => c){
  const rows = joined(all, spotById);
  const g = spotById.get(newest.spot_id);
  if(!g) return '';
  const before = rows.filter(x => x.c.id !== newest.id && String(x.c.checked_at) <= String(newest.checked_at));
  if(!before.length) return t('passport.firstStamp');
  if(!before.some(x => x.g.country === g.country)) return t('passport.firstInCountry', { country: countryName(g.country) });
  if(!before.some(x => cityKey(x.g) === cityKey(g))){
    const year = String(newest.checked_at).slice(0, 4);
    const cities = new Set([...before.filter(x => String(x.c.checked_at).slice(0, 4) === year).map(x => cityKey(x.g)), cityKey(g)]).size;
    const city = g.suburb || g.name;
    return cities > 1 ? t('passport.firstInCityNth', { city, nth: ordinal(cities) }) : t('passport.firstInCity', { city });
  }
  const visits = before.filter(x => x.g.id === g.id).length + 1;
  if(visits > 1) return t('passport.visitNth', { nth: ordinal(visits) });
  return t('passport.gymNth', { nth: ordinal(new Set([...before.map(x => x.g.id), g.id]).size) });
}

// Milestones earned by the newest check-in, highest first (sec. 12.3). home: the person's home country code or ''.
// {kind, title, sentence, pose}; the sheet shows the first and lists the others in one line.
export function milestonesFor(all, newest, spotById, { home = '', countryName = c => c } = {}){
  const rows = joined(all, spotById);
  const g = spotById.get(newest.spot_id);
  if(!g) return [];
  const before = rows.filter(x => x.c.id !== newest.id && String(x.c.checked_at) <= String(newest.checked_at));
  const out = [];
  if(!before.some(x => x.g.country === g.country) && before.length && (!home || g.country !== home)){
    const abroadBefore = home ? before.some(x => x.g.country !== home) : true;
    const countries = new Set([...before.map(x => x.g.country), g.country]).size;
    out.push(abroadBefore || !home
      ? { kind: 'country', title: t('ms.countryTitle', { country: countryName(g.country) }), sentence: t('ms.countriesIn', { count: countries }), pose: countries >= COUNTRY_BADGE ? 'country' : 'abroad' }
      : { kind: 'abroad', title: t('ms.abroadTitle'), sentence: t('ms.abroadSentence', { name: g.name, country: countryName(g.country) }), pose: 'abroad' });
  }
  const gymsBefore = new Set(before.map(x => x.g.id)), gymsNow = new Set([...gymsBefore, g.id]).size;
  if(gymsNow > gymsBefore.size && gymsNow % 5 === 0){
    out.push({ kind: 'gyms', title: t('common.gymCount', { count: gymsNow }), sentence: t('ms.gymsSentence', { nth: ordinal(gymsNow), name: g.name }), pose: gymsBadge(gymsNow) });
  }
  if(!before.length) out.push({ kind: 'first', title: t('ms.firstTitle'), sentence: t('ms.firstSentence', { name: g.name }), pose: 'first' });
  return out;
}

// ----- grades -----
// Comparable rank within one system, or null. V-scale: VB, V0..V17 (a trailing +/- nudges). YDS: 5.5..5.15d.
// Font and French: 3..9 with a letter A-C and an optional +/- ("6A+", "F7a", "Fb 6C"). 3, 4 and 5 may stand alone (the middle
// of their letters); a bare 6 or higher may be a V grade without its V, so it does not rank.
export function gradeRank(grade, system){
  const s = String(grade || '').trim().toUpperCase().replace(/\s+/g, '');
  if(system === 'v-scale'){
    if(/^VB[+-]?$/.test(s)) return -1;
    const m = /^V(\d{1,2})([+-])?$/.exec(s);
    if(!m || Number(m[1]) > 17) return null;
    return Number(m[1]) + (m[2] === '+' ? 0.3 : m[2] === '-' ? -0.3 : 0);
  }
  if(system === 'yds'){
    const m = /^5\.(\d{1,2})([ABCD])?([+-])?$/.exec(s);
    if(!m || Number(m[1]) > 15) return null;
    const letter = m[2] ? 'ABCD'.indexOf(m[2]) * 0.25 : 0.375;
    return Number(m[1]) + letter + (m[3] === '+' ? 0.1 : m[3] === '-' ? -0.1 : 0);
  }
  if(system === 'font' || system === 'french'){
    const m = /^(?:F|FB|FONT)?([3-9])([ABC])?([+-])?$/.exec(s);
    if(!m || (!m[2] && Number(m[1]) > 5)) return null;
    return Number(m[1]) + (m[2] ? 'ABC'.indexOf(m[2]) * 0.25 : 0.25) + (m[3] === '+' ? 0.1 : m[3] === '-' ? -0.1 : 0);
  }
  return null;
}

// The system a typed grade belongs to: a boulder is V-scale or Font, a rope climb YDS or French. Text that fits neither
// keeps the first of the pair, as before. Logs from before 2027-01-02 store every boulder as V-scale and every rope climb
// as YDS, whatever was typed, so reading goes by the text too.
export function gradeSystem(grade, climbType){
  const pair = climbType === 'indoor-bouldering' ? ['v-scale', 'font'] : ['yds', 'french'];
  return pair.find(system => gradeRank(grade, system) !== null) || pair[0];
}
const systemOf = c => gradeSystem(c.grade, ['yds', 'french'].includes(c.grade_system) ? 'rope' : 'indoor-bouldering');

// The best sent climb per system: {system: {rank, grade}}.
function topSends(climbs){
  const best = {};
  for(const c of climbs || []){
    if(c.sent === false) continue;
    const system = systemOf(c), rank = gradeRank(c.grade, system);
    if(rank !== null && !(best[system]?.rank >= rank)) best[system] = { rank, grade: String(c.grade).trim() };
  }
  return best;
}

// A new highest SENT grade in a system the person has logged before. prev/next: [{grade, grade_system, sent}].
export function newTopGrade(prev, next){
  const before = topSends(prev);
  let best = null;
  for(const [system, top] of Object.entries(topSends(next))){
    const gain = before[system] ? top.rank - before[system].rank : 0;
    if(gain > 0 && (!best || gain > best.gain)) best = { gain, grade: top.grade };
  }
  return best && { kind: 'grade', title: t('ms.gradeTitle', { grade: best.grade }), sentence: t('ms.gradeSentence'), pose: 'grade' };
}

// Was there ever a new top grade (newTopGrade, replayed over the log in the order it was written)?
function everNewTopGrade(sessions){
  const best = {};
  for(const s of [...sessions].sort((a, b) => String(a.created_at || a.session_date).localeCompare(String(b.created_at || b.session_date)))){
    for(const [system, { rank }] of Object.entries(topSends(s.session_climbs))){
      if(best[system] !== undefined && rank > best[system]) return true;
      best[system] = Math.max(rank, best[system] ?? -Infinity);
    }
  }
  return false;
}

// The passport's badges: [{kind, earned, name, how, done, total}] (done/total only where progress is countable).
// sessions: the log with its climbs, contributions: approved gyms + edits; null = could not be read, and that badge is
// left out rather than shown as not earned.
export function badges(checkins, spotById, { sessions = null, contributions = null } = {}){
  const { gyms, countries } = passportStats(checkins, spotById);
  const counted = (kind, name, n, total) => ({ kind, earned: n >= total, name, how: '', done: Math.min(n, total), total });
  const out = [
    { kind: 'first', earned: gyms > 0, name: t('ms.firstTitle'), how: t('badge.howFirst') },
    { kind: 'abroad', earned: countries >= 2, name: t('ms.abroadTitle'), how: t('badge.howAbroad') },
    counted('country', t('regions.countryCount', { count: COUNTRY_BADGE }), countries, COUNTRY_BADGE),
    counted('gyms-bronze', t('common.gymCount', { count: 5 }), gyms, 5),
    counted('gyms-silver', t('common.gymCount', { count: 25 }), gyms, 25),
    counted('gyms-gold', t('common.gymCount', { count: 50 }), gyms, 50),
  ];
  if(sessions) out.push({ kind: 'grade', earned: everNewTopGrade(sessions), name: t('badge.grade'), how: t('badge.howGrade') });
  if(contributions !== null) out.push({ kind: 'contribution', earned: contributions > 0, name: t('badge.contribution'), how: t('badge.howContribution') });
  return out;
}

// The person's home country for "abroad": the region of the browser locale (en-AU -> AU), else ''.
export function homeFromLocale(lang){
  const m = /[-_]([A-Za-z]{2})(?:$|[-_])/.exec(String(lang || ''));
  return m ? m[1].toUpperCase() : '';
}

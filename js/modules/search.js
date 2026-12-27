// Search field + results (DESIGN.md sec. 9, basic): one combobox over gyms, cities, regions and countries.
//   Desktop: in the top bar, results in a popover. Below 1024px: over the map; focusing it opens a full-height panel.
//   Empty field: recent searches (up to 5, this device only), cities to try and the "Worth traveling for" countries.
//   Browse (the Regions tab): every country with gyms, grouped by continent, so no place is reachable only by typing.
//   Keyboard: arrows move, Enter selects (or applies the text as a list filter), Escape closes.
import { COUNTRY_LABELS, COUNTRY_TO_REGION, REGION_LABELS, countryEnglish } from './constants.js';
import { metroName, t, th } from './i18n.js';
import { localFirst, searchGroupHtml, searchOptionHtml } from './list-html.js';
import { stateLabel, stateLabelEn } from './map.js';
import { buildSearchIndex, findPlace, querySearchIndex } from './search-index.js';
import { appState } from './state.js';

export const RECENT_KEY = 'bouldeer_recent_searches';
const FEATURED = ['CN', 'JP', 'KR', 'US', 'DE', 'GB'];      // "Worth traveling for" (kept at the owner's request)
// Cities to try ("Try a city"): well-covered ones on three continents. local: the name in its own script, shown so people see
// that they can type it.
const SUGGESTED_CITIES = [
  { key: 'JP:TOKYO:~tokyo', local: '東京' }, { key: 'KR:SEOUL:~seoul', local: '서울' }, { key: 'CN:CHENGDU:~chengdu', local: '成都' },
  { key: 'FR:ILE_DE_FRANCE:~paris' }, { key: 'GB:ENGLAND:~london' }, { key: 'US:NY:~new-york' },
];
const $ = id => document.getElementById(id);
let cb = {};
let results = [];          // entries in display order; options refer to them by index
let active = -1;
let timer = null;
let mode = 'query';        // 'query' | 'browse'

export function rebuildSearchIndex(){
  const first = !appState.searchIndex;
  appState.searchIndex = buildSearchIndex(appState.spots, { countryLabels: COUNTRY_LABELS, countryAlt: countryEnglish, stateLabel, stateLabelEn, metroName, localFirst });
  if(first && isSearchOpen()) render();      // opened before the gyms arrived: replace the loading note
}

function readRecent(){
  try{
    const r = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(r) ? r.filter(e => e && typeof e.key === 'string' && typeof e.label === 'string').slice(0, 5) : [];
  }catch(err){ return []; }
}
function remember(entry){
  const slim = { kind: entry.kind, key: entry.key, label: entry.label, secondary: entry.secondary || '' };
  const next = [slim, ...readRecent().filter(e => !(e.kind === slim.kind && e.key === slim.key))].slice(0, 5);
  try{ localStorage.setItem(RECENT_KEY, JSON.stringify(next)); }catch(err){ /* ignore */ }
}
// A recent entry is re-resolved against the live index, so a stale or tampered local value can only ever select a place
// or gym that exists.
function resolve(entry){
  const idx = appState.searchIndex;
  if(!idx) return null;
  if(entry.kind === 'gym') return idx.gyms.find(g => g.id === entry.key) || null;
  return idx.places.find(p => p.key === entry.key && p.kind === entry.kind) || null;
}

const panel = () => $('searchPanel');
const input = () => $('searchInput');
export const isSearchOpen = () => $('search').classList.contains('is-open');

function setOpen(open){
  $('search').classList.toggle('is-open', open);
  input().setAttribute('aria-expanded', String(open));
  panel().hidden = !open;
  document.body.classList.toggle('search-open', open);
  if(!open){ active = -1; input().removeAttribute('aria-activedescendant'); }
}

const listbox = html => `<div role="listbox" id="searchListbox" aria-label="${th('search.results')}">${html}</div>`;

function renderGroups(groups){
  results = [];
  const html = groups.filter(g => g.items.length).map(g => searchGroupHtml(g.title, g.items.map(e => {
    results.push(e.entry || e);
    return searchOptionHtml(e.entry || e, results.length - 1, { recent: !!e.recent, secondary: e.secondary });
  }).join(''))).join('');
  active = -1;
  input().removeAttribute('aria-activedescendant');
  return html;
}

function render(){
  const q = input().value.trim();
  $('searchClear').hidden = !q;
  const idx = appState.searchIndex;
  if(!idx){ panel().innerHTML = `<p class="search-note">${th('search.loading')}</p>`; return; }
  if(!q){
    const countries = idx.places.filter(p => p.kind === 'country');
    const groups = [{ title: t('search.recent'), items: readRecent().map(resolve).filter(Boolean).map(entry => ({ entry, recent: true })) }];
    if(mode === 'browse'){
      const byRegion = {};
      countries.forEach(c => { const r = COUNTRY_TO_REGION[c.country] || 'other'; (byRegion[r] = byRegion[r] || []).push(c); });
      Object.keys(REGION_LABELS).concat('other').forEach(r => {
        if(byRegion[r]) groups.push({ title: REGION_LABELS[r] || t('search.other'), items: byRegion[r].sort((a, b) => a.label.localeCompare(b.label)) });
      });
    } else {
      const shown = new Set(groups[0].items.map(i => i.entry.key));
      groups.push({ title: t('search.tryCity'), items: SUGGESTED_CITIES.filter(c => !shown.has(c.key)).map(c => {
        const entry = findPlace(idx, c.key);       // null when the list has no gym there
        const country = entry && countries.find(p => p.country === entry.country);
        return entry && { entry, secondary: [c.local !== entry.label && c.local, country && country.label].filter(Boolean).join(' · ') };
      }).filter(Boolean) });
      groups.push({ title: t('explore.worth'), items: FEATURED.map(code => countries.find(c => c.country === code)).filter(Boolean) });
    }
    panel().innerHTML = listbox(renderGroups(groups));
    return;
  }
  const r = querySearchIndex(idx, q);
  if(!r.total){
    results = [];
    panel().innerHTML = `<p class="search-note">${th('search.nothing', { term: q })}</p>`;
    return;
  }
  panel().innerHTML = listbox(renderGroups([
    { title: t('search.cities'), items: r.city }, { title: t('search.regions'), items: r.region },
    { title: t('search.countries'), items: r.country }, { title: t('search.gyms'), items: r.gym },
  ]));
}

function setActive(i){
  const opts = panel().querySelectorAll('[role="option"]');
  if(!opts.length) return;
  active = (i + opts.length) % opts.length;
  opts.forEach((o, n) => o.setAttribute('aria-selected', String(n === active)));
  input().setAttribute('aria-activedescendant', opts[active].id);
  opts[active].scrollIntoView({block: 'nearest'});
}

function choose(entry){
  if(!entry) return;
  remember(entry);
  input().value = '';
  setOpen(false);
  input().blur();
  if(entry.kind === 'gym') cb.onGym(entry.id);
  else cb.onPlace(entry);
}

export function openSearch({browse = false} = {}){
  mode = browse ? 'browse' : 'query';
  setOpen(true);
  render();
  input().focus();
}
export function closeSearch(){ setOpen(false); }

export function initSearch(callbacks){
  cb = callbacks;
  const field = input();
  field.addEventListener('focus', ()=>{ if(!isSearchOpen()){ mode = 'query'; setOpen(true); render(); } });
  field.addEventListener('input', ()=>{
    mode = 'query';
    if(!isSearchOpen()) setOpen(true);
    clearTimeout(timer);
    timer = setTimeout(render, 120);
  });
  field.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowDown'){ e.preventDefault(); if(!isSearchOpen()){ setOpen(true); render(); } setActive(active + 1); }
    else if(e.key === 'ArrowUp'){ e.preventDefault(); setActive(active - 1); }
    else if(e.key === 'Enter'){
      e.preventDefault();
      clearTimeout(timer);
      if(active >= 0) choose(results[active]);
      else if(field.value.trim()){
        const text = field.value.trim();
        if(mode === 'query') render();            // results for exactly this text, even if typed faster than the debounce
        // Enter on a query that names a place ("Sydney", "도쿄", "climbing gym chengdu") goes to that place; anything else
        // stays a text search over gym names and areas (sec. 9.3).
        const r = appState.searchIndex ? querySearchIndex(appState.searchIndex, text) : null;
        if(r && r.exact){ choose(r.exact); return; }
        field.value = ''; setOpen(false); field.blur(); cb.onText(text, r ? r.core : '');
      }
    } else if(e.key === 'Escape' && isSearchOpen()){
      e.preventDefault();          // tells explore.js's Escape handler this key is handled (the peek card stays open)
      setOpen(false);
    }
  });
  // mousedown keeps focus in the field (combobox pattern); click selects.
  panel().addEventListener('mousedown', (e)=>{ if(e.target.closest('[role="option"]')) e.preventDefault(); });
  panel().addEventListener('click', (e)=>{
    const opt = e.target.closest('[role="option"]');
    if(opt) choose(results[Number(opt.dataset.index)]);
  });
  $('searchClear').addEventListener('click', ()=>{ field.value = ''; render(); field.focus(); });
  $('searchBack').addEventListener('click', ()=>{ field.value = ''; setOpen(false); });
  document.addEventListener('pointerdown', (e)=>{ if(isSearchOpen() && !e.target.closest('#search')) setOpen(false); });
}

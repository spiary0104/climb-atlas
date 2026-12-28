// Explore markup builders (DESIGN.md sec. 7.4, 7.10, 13): dense row, photo card, carousel card, peek card, empty states,
// skeletons and the boulder placeholder. Pure (no DOM, no appState): list.js / explore.js pass the per-user state in.
// Every database value goes through escapeHtml(); photos go through safeUrl() first. Buttons carry data-* actions that one
// delegated listener reads back, never inline handlers, so an id or name can never become code.
import { TYPE_LABELS } from './constants.js';
import { escapeHtml, safeUrl } from './html-safe.js';
import { emptyArt, firstRunArt } from './brand.js';
import { directionsUrl } from './utils.js';
import { icon } from './icons.js';
import { currentLocale, pagePath, t, th } from './i18n.js';
import { PROVENANCE_LABELS, publicNotes } from './provenance.js';

const TYPE_CLASS = { 'indoor-bouldering': 'boulder', 'top-rope': 'toprope', 'lead-climbing': 'lead', 'board-room': 'board' };
const knownTypes = types => (Array.isArray(types) ? types : []).filter(t => TYPE_CLASS[t]);

// The boulder placeholder: one shared symbol (the deer art's holds boulder) plus the gym's initial as text (sec. 13). Sits
// under any photo, so a photo that fails to load (the capture-phase error handler hides it) falls back to it with no extra DOM work.
export function thumbHtml(g, size){
  const photo = safeUrl(g.photo);          // only absolute http(s) links are ever rendered as an image
  const initial = String(g.name || '?').trim().charAt(0).toUpperCase() || '?';
  return `<span class="thumb thumb--${size === 'card' ? 'card' : size === 'peek' ? 'peek' : 'row'}" aria-hidden="true">`
    + `<svg class="placeholder-art" aria-hidden="true" focusable="false"><use href="assets/boulder.svg#boulder"/></svg>`
    + `<span class="placeholder-letter">${escapeHtml(initial)}</span>`
    + `${photo ? `<img class="gym-photo" src="${escapeHtml(photo)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}</span>`;
}

// The gym's own name in its local script (name_local, e.g. 香蕉攀岩(上地店)) shown with the English name. Empty when unknown or
// the same as the name. lang lets the browser pick the right CJK glyphs; the display face has none, so it is set in the body face.
const LOCAL_LANG = { CN: 'zh-Hans', TW: 'zh-Hant', HK: 'zh-Hant', MO: 'zh-Hant', JP: 'ja', KR: 'ko' };
export const localLang = g => LOCAL_LANG[g && g.country] || '';
export function localName(g){
  const s = g && typeof g.name_local === 'string' ? g.name_local.trim() : '';
  return s && s !== String(g.name || '').trim() ? s : '';
}
// Which name leads: the gym's own name when the interface reads its script (Chinese interface: CN/TW/HK/MO gyms; Japanese: JP;
// Korean: KR), the English name otherwise. The other one follows as the small second line, so both are always shown.
const READS = { 'zh-CN': ['CN', 'TW', 'HK', 'MO'], 'zh-TW': ['CN', 'TW', 'HK', 'MO'], ja: ['JP'], ko: ['KR'] };
export const localFirst = g => !!localName(g) && (READS[currentLocale()] || []).includes(g.country);
export const primaryName = g => localFirst(g) ? localName(g) : (g && g.name) || '';
export function primaryNameHtml(g){
  if(!localFirst(g)) return escapeHtml(g.name);
  const lang = localLang(g);
  return `<span${lang ? ` lang="${lang}"` : ''}>${escapeHtml(localName(g))}</span>`;
}
export function localNameHtml(g, cls = ''){
  const s = localName(g);
  if(!s) return '';
  if(localFirst(g)) return `<span class="local-name ${escapeHtml(cls)}" lang="en">${escapeHtml(g.name)}</span>`;   // the English name second
  const lang = localLang(g);
  return `<span class="local-name ${escapeHtml(cls)}"${lang ? ` lang="${lang}"` : ''}>${escapeHtml(s)}</span>`;
}
// "Banana Climbing (Shangdi), 香蕉攀岩(上地店)" for an accessible label (the leading name first).
const spokenName = g => localFirst(g) ? [localName(g), g.name].join(', ') : [g.name, localName(g)].filter(Boolean).join(', ');

export const typeDotsHtml = types => knownTypes(types).map(t => `<span class="type-dot type-dot--${TYPE_CLASS[t]}" aria-hidden="true"></span>`).join('');
export const typeTagsHtml = types => knownTypes(types).map(t => `<span class="type-tag type-tag--${TYPE_CLASS[t]}">${escapeHtml(TYPE_LABELS[t])}</span>`).join('');
const typeText = types => knownTypes(types).map(t => TYPE_LABELS[t]).join(', ');

// Provenance mark after the name (sec. 10.2): grey ring-dot for community-added (the default), forest for
// community-verified, nothing for verified. The state comes from provenance.js via ctx; labels are fixed strings.
const MARKS = { 'listed': ['community', 'provenance.listed'], 'community-added': ['community', 'provenance.communityAdded'], 'community-verified': ['verified', 'provenance.communityVerified'] };
export function provenanceMarkHtml(state = 'community-added'){
  const m = MARKS[state];
  if(!m) return '';
  const label = escapeHtml(t(m[1]));
  return `<span class="provenance-mark provenance-mark--${m[0]}" title="${label}"></span><span class="visually-hidden">, ${escapeHtml(t(m[1]).toLowerCase())}</span>`;
}

const placeLine = (g, ctx) => [g.suburb, ctx.region].filter(Boolean).join(' · ');

// The open/closed fragment (hours.js statusLine, passed in as ctx.hours = {state, text}): fixed words and clock times, escaped
// anyway. Unknown, unreadable or malformed renders nothing (DESIGN.md DNA #3). data-hours-id lets explore.js refresh the text
// once a minute without rebuilding the list.
const hoursOf = ctx => (ctx.hours && (ctx.hours.state === 'open' || ctx.hours.state === 'closed') && typeof ctx.hours.text === 'string' && ctx.hours.text ? ctx.hours : null);
// "Open · until 10pm" -> word "Open" + detail " · until 10pm". On phones the row shows only the word (css/explore.css), so the
// status never squeezes the place name; cards, the peek card and the gym page keep the full line. explore.js writes the same split.
export function hoursParts(state, text){
  const word = t(state === 'open' ? 'hours.open' : 'hours.closed');
  return text.startsWith(word) ? { word, detail: text.slice(word.length) } : { word: text, detail: '' };
}
export function hoursHtml(g, ctx, tag, cls){
  const h = hoursOf(ctx);
  if(!h) return '';
  const { word, detail } = hoursParts(h.state, h.text);
  return `<${tag} class="${cls} hours-state hours-state--${h.state} tnum" data-hours-id="${escapeHtml(g.id)}">${escapeHtml(word)}`
    + (detail ? `<span class="hours-detail">${escapeHtml(detail)}</span>` : '') + `</${tag}>`;
}

function saveButton(g, saved, extraClass){
  return `<button type="button" class="btn btn-tertiary btn-icon btn-sm save-toggle ${extraClass}" data-gym-action="save" data-spot-id="${escapeHtml(g.id)}"`
    + ` aria-pressed="${saved ? 'true' : 'false'}" aria-label="${th('gym.saveAria', {name: g.name})}">${icon('bookmark-simple', {size:'sm'})}</button>`;
}

// Dense row (56px): thumb · name + provenance · type dots + "Suburb · Region" · distance + save toggle.
export function rowHtml(g, ctx = {}){
  return `<div class="gym-row${ctx.selected ? ' is-selected' : ''}" data-id="${escapeHtml(g.id)}" role="listitem">`
    + `<button type="button" class="gym-row-main" data-gym-action="open" data-spot-id="${escapeHtml(g.id)}" aria-label="${escapeHtml(spokenName(g))}, ${escapeHtml(typeText(g.types))}, ${escapeHtml(placeLine(g, ctx))}${hoursOf(ctx) ? ', ' + escapeHtml(hoursOf(ctx).text) : ''}">`
    + thumbHtml(g, 'row')
    + `<span class="gym-row-text"><span class="gym-row-name"><span class="gym-row-title">${primaryNameHtml(g)}</span>${localNameHtml(g, 'local-name--inline')}${provenanceMarkHtml(ctx.provenance)}</span>`
    + `<span class="gym-row-meta">${typeDotsHtml(g.types)}<span class="gym-row-place">${escapeHtml(placeLine(g, ctx))}</span>${hoursHtml(g, ctx, 'span', 'gym-row-hours')}</span></span></button>`
    + `<span class="gym-row-side">${ctx.distance ? `<span class="gym-row-distance tnum">${escapeHtml(ctx.distance)}</span>` : ''}${saveButton(g, ctx.saved, 'gym-row-save')}</span></div>`;
}

// Photo card (opt-in): 4:3 photo or placeholder · name (Fraunces) · "Suburb, Region · distance" · type tags.
export function cardHtml(g, ctx = {}){
  const meta = [[g.suburb, ctx.region].filter(Boolean).join(', '), ctx.distance].filter(Boolean).join(' · ');
  return `<div class="gym-card${ctx.selected ? ' is-selected' : ''}" data-id="${escapeHtml(g.id)}" role="listitem">`
    + `<button type="button" class="gym-card-main" data-gym-action="open" data-spot-id="${escapeHtml(g.id)}">`
    + thumbHtml(g, 'card')
    + `<span class="gym-card-body"><span class="gym-card-name">${primaryNameHtml(g)}${provenanceMarkHtml(ctx.provenance)}</span>${localNameHtml(g, 'local-name--block')}`
    + `<span class="gym-card-meta tnum">${escapeHtml(meta)}</span>${hoursHtml(g, ctx, 'span', 'gym-card-hours')}<span class="gym-card-tags">${typeTagsHtml(g.types)}</span></span></button>`
    + saveButton(g, ctx.saved, 'gym-card-save') + `</div>`;
}

// Mobile pin-tap carousel card: compact photo card, one per gym in the tapped cluster (sec. 7.9).
export function carouselCardHtml(g, ctx = {}){
  return `<button type="button" class="carousel-card${ctx.selected ? ' is-selected' : ''}" data-gym-action="details" data-spot-id="${escapeHtml(g.id)}">`
    + thumbHtml(g, 'row')
    + `<span class="carousel-card-body"><span class="carousel-card-name">${primaryNameHtml(g)}</span>${localNameHtml(g, 'local-name--block local-name--clip')}`
    + `<span class="carousel-card-meta">${typeDotsHtml(g.types)}${escapeHtml(placeLine(g, ctx))}</span>${hoursHtml(g, ctx, 'span', 'carousel-card-hours')}`
    + `${ctx.distance ? `<span class="carousel-card-distance tnum">${escapeHtml(ctx.distance)}</span>` : ''}</span></button>`;
}

// Peek card (replaces the MapLibre popup): everything the popup offered, same data-* action contract.
export function peekHtml(g, ctx = {}){
  const photo = safeUrl(g.photo);
  const id = escapeHtml(g.id);
  const where = [g.suburb, ctx.region, ctx.country && ctx.country !== ctx.region ? ctx.country : ''].filter(Boolean).join(', ');
  // The public description (in the list read); legacy research notes only when the whole row has been loaded.
  const notes = (typeof g.description === 'string' && g.description.trim()) || publicNotes(g.notes);
  return `<div class="peek-head"><h2 class="peek-name" id="peekTitle">${primaryNameHtml(g)}${localNameHtml(g, 'local-name--block local-name--heading')}</h2>`
    + `<button type="button" class="btn btn-tertiary btn-icon btn-sm peek-close" data-gym-action="close" aria-label="${th('common.close')}">${icon('x', {size:'sm'})}</button></div>`
    + `${photo ? `<img class="gym-photo peek-photo" src="${escapeHtml(photo)}" alt="${escapeHtml(primaryName(g))}" loading="lazy" referrerpolicy="no-referrer">` : ''}`
    + `<div class="peek-tags">${typeTagsHtml(g.types)}</div>`
    + `<p class="peek-meta">${escapeHtml(where)}${ctx.distance ? ` · <span class="tnum">${escapeHtml(ctx.distance)}</span>` : ''}</p>`
    + hoursHtml(g, ctx, 'p', 'peek-hours')
    + `<p class="provenance-line">${provenanceMarkHtml(ctx.provenance)}${escapeHtml(PROVENANCE_LABELS[ctx.provenance] || PROVENANCE_LABELS['community-added'])}</p>`
    + `${g.address ? `<p class="peek-address">${escapeHtml(g.address)}</p>` : ''}`
    + `${notes ? `<p class="peek-notes">${escapeHtml(notes)}</p>` : ''}`
    + `<div class="peek-actions">`
    + `<button type="button" class="btn btn-secondary btn-sm" data-gym-action="save" data-spot-id="${id}" aria-pressed="${ctx.saved ? 'true' : 'false'}">${icon('bookmark-simple', {size:'sm'})}${th('peek.save')}</button>`
    + `<button type="button" class="btn btn-secondary btn-sm" data-gym-action="climbed" data-spot-id="${id}" aria-pressed="${ctx.climbed ? 'true' : 'false'}">${icon('check', {size:'sm'})}${th('peek.climbed')}</button>`
    + `<a class="btn btn-secondary btn-sm peek-directions" href="${escapeHtml(directionsUrl(g))}" target="_blank" rel="noopener noreferrer">${icon('navigation-arrow', {size:'sm'})}${th('peek.directions')}</a></div>`
    + `<div class="peek-more">${ctx.href ? `<a class="btn btn-tertiary btn-sm" href="${escapeHtml(ctx.href)}" data-link>${icon('caret-right', {size:'sm'})}${th('peek.openPage')}</a>` : ''}`
    + `<button type="button" class="btn btn-tertiary btn-sm" data-gym-action="edit" data-spot-id="${id}">${icon('pencil-simple', {size:'sm'})}${th('peek.suggestEdit')}</button>`
    + `<button type="button" class="btn btn-tertiary btn-sm" data-gym-action="report" data-spot-id="${id}">${icon('flag', {size:'sm'})}${th('peek.report')}</button></div>`;
}

// The first-visit card (list.js renderIntro; sec. 7.10), shown before the data loads: the waving deer, what Bouldeer is, and a
// city search. Fixed wording, so nothing moves when the gyms arrive.
export function introHtml(){
  // The brand sits inside the sentence ({brand}) so each language places it (and attaches its particles: Bouldeer는).
  const [introBefore, introAfter = ''] = th('explore.intro', {}).split('{brand}');   // no value: t() keeps the placeholder
  return firstRunArt('intro') + `<div class="explore-intro-body"><h2 class="explore-intro-title">${th('explore.introTitle')}</h2>`
    + `<p class="explore-intro-text">${introBefore}<strong>Bouldeer</strong>${introAfter} <a class="link" href="${escapeHtml(pagePath('about'))}">${th('me.about')}</a></p>`
    + `<button type="button" class="btn btn-primary explore-intro-search" data-intro-search>${icon('magnifying-glass', {size:'sm'})}${th('explore.searchCity')}</button></div>`
    + `<button type="button" class="btn btn-tertiary btn-icon btn-sm" data-intro-close aria-label="${th('common.dismiss')}">${icon('x', {size:'sm'})}</button>`;
}

// The three list empty states (sec. 7.10), each with its deer (sec. 12.2 tier 4b) unless another one is already on screen
// (art: false: the first-run backpacker or the offline banner).
export function emptyHtml(kind, term = '', { art = true } = {}){
  const deer = art ? emptyArt(kind === 'search' || kind === 'filters' ? 'results' : 'area') : '';
  if(kind === 'search') return `<div class="empty-state">${deer}<p class="empty-title">${th('empty.searchTitle', {term})}</p>`
    + `<button type="button" class="btn btn-secondary" data-list-action="search-city">${th('empty.searchCity')}</button></div>`;
  if(kind === 'filters') return `<div class="empty-state">${deer}<p class="empty-title">${th('empty.noMatch')}</p>`
    + `<button type="button" class="btn btn-secondary" data-list-action="clear-filters">${th('empty.clearFilters')}</button></div>`;
  return `<div class="empty-state">${deer}<p class="empty-title">${th('empty.area')}</p><div class="empty-actions">`
    + `<button type="button" class="btn btn-secondary" data-list-action="zoom-out">${th('empty.zoomOut')}</button>`
    + `<button type="button" class="btn btn-secondary" data-list-action="add-gym">${th('topbar.addGym')}</button></div></div>`;
}

// The offline banner over the saved list (main.js): the deer without a signal, then the sentence.
export const offlineBannerHtml = () => emptyArt('offline', 56) + `<span>${th('explore.offline')}</span>`;

// "Zoom in to see all 1,204": the list never dumps more than the cap (sec. 7.2).
export function capRowHtml(total){
  return `<div class="list-cap" role="listitem"><button type="button" class="btn btn-tertiary btn-sm" data-list-action="zoom-in">`
    + `${th('list.zoomIn', {count: Number(total)})}</button></div>`;
}

// Removable pill for an applied place or text filter, shown after the fixed chips (sec. 7.5, 7.6).
export function appliedPillHtml(kind, label){
  const which = kind === 'place' ? 'place' : 'text';
  const shown = which === 'text' ? '“' + label + '”' : label;
  return `<button type="button" class="chip chip-applied" data-remove-filter="${which}" aria-label="${th('filters.removeAria', {label: shown})}">`
    + `<span class="chip-label">${escapeHtml(shown)}</span>${icon('x', {size:'sm'})}</button>`;
}

// Search results (sec. 9.2): grouped listbox options. `index` is the position in search.js's own result array; the
// option carries only that number, so nothing from the database is ever read back out of the DOM.
const KIND_ICON = { city: 'buildings', region: 'map-trifold', country: 'globe-hemisphere-west', gym: 'map-pin', recent: 'clock-counter-clockwise' };
export function searchOptionHtml(entry, index, { recent = false, secondary = entry.secondary } = {}){
  const kind = recent ? 'recent' : KIND_ICON[entry.kind] ? entry.kind : 'gym';
  const count = !recent && entry.kind !== 'gym' && entry.count ? `<span class="search-option-count tnum">${escapeHtml(t('common.gymCount', {count: entry.count}))}</span>` : '';
  return `<div class="search-option" role="option" id="search-opt-${Number(index)}" data-index="${Number(index)}" aria-selected="false">`
    + icon(KIND_ICON[kind], {size:'sm'})
    + `<span class="search-option-text"><span class="search-option-label">${escapeHtml(entry.label)}</span>`
    + `${secondary ? `<span class="search-option-secondary">${escapeHtml(secondary)}</span>` : ''}</span>${count}</div>`;
}
export function searchGroupHtml(title, optionsHtml){
  return `<div class="search-group" role="group" aria-label="${escapeHtml(title)}"><div class="search-group-title" aria-hidden="true">${escapeHtml(title)}</div>${optionsHtml}</div>`;
}

export function skeletonHtml(view){
  return view === 'cards'
    ? Array.from({length: 3}, () => '<div class="skeleton-card" aria-hidden="true"><span></span><span></span><span></span></div>').join('')
    : Array.from({length: 6}, () => '<div class="skeleton-row" aria-hidden="true"><span></span><span></span></div>').join('');
}

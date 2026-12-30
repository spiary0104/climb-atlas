// Page markup builders (DESIGN.md sec. 8 gym page; shared page parts: breadcrumb, static map thumbnail, page cards).
// Pure (no DOM, no appState): the page controllers pass per-user state in. Every database value goes through
// escapeHtml(); photos through safeUrl() first. Actions are data-page-action + data-spot-id; links are
// <a href data-link> that the router turns into History API navigation. A section with no data renders nothing
// (DNA #3); the only substitute is the single contribution prompt.
import { companionArt, emptyArt, firstRunArt, sealSvg } from './brand.js';
import { essentialsRowsHtml, facilitiesHtml, hasPracticalInfo } from './gym-info.js';
import { escapeHtml, safeUrl } from './html-safe.js';
import { formatDate, formatNumber, languageOptionsHtml, pagePath, t, th } from './i18n.js';
import { directionsUrl } from './utils.js';
import { icon } from './icons.js';
import { hoursHtml, localLang, localNameHtml, primaryName, primaryNameHtml, provenanceMarkHtml, thumbHtml, typeTagsHtml } from './list-html.js';
import { pinSvg } from './pin-html.js';
import { publicNotes } from './provenance.js';
import { addressActionsHtml, essentialsSourceHtml, visitorHtml } from './visit-html.js';

// The address in the local script (address_local) above the English one, on the gym page only (the list read does not carry it).
const localAddressHtml = g => {
  const s = typeof g.address_local === 'string' ? g.address_local.trim() : '';
  if(!s || s === String(g.address || '').trim()) return '';
  const lang = localLang(g);
  return `<p class="panel-row local-address"${lang ? ` lang="${lang}"` : ''}>${escapeHtml(s)}</p>`;
};

const link = (href, text, cls = 'link link-quiet') => `<a class="${cls}" href="${escapeHtml(href)}" data-link>${escapeHtml(text)}</a>`;

// crumbs: [{href?, label, current?}] -- an item with current: true (or no href) is the page itself and is not a link.
export function breadcrumbHtml(crumbs){
  const items = crumbs.filter(c => c && c.label).map(c => c.href && !c.current
    ? `<li>${link(c.href, c.label)}</li>` : `<li aria-current="page">${escapeHtml(c.label)}</li>`);
  return `<nav class="breadcrumb" aria-label="${th('nav.breadcrumb')}"><ol>${items.join('')}</ol></nav>`;
}

// A static map: a slot the page fills with a small non-interactive map (mini-map.js; the same light basemap as
// Explore, which is keyless as vector tiles -- CARTO's raster tiles need an API key), the pin, a link to Explore and the
// basemap credit. Coordinates travel as numbers in data-* attributes, never as markup.
// wide: fills its column (region pages) instead of a fixed square; points: the page passes its gyms as dots.
export function mapThumbHtml({ lat, lng, zoom = 14, size = 120, href, label, types = null, wide = false, points = false }){
  if(!Number.isFinite(lat) || !Number.isFinite(lng)) return '';
  const pin = types ? `<span class="map-thumb-pin">${pinSvg({ types })}</span>` : '';
  const box = wide ? ' map-thumb--wide' : '';
  const dims = wide ? '' : ` style="width:${Number(size)}px;height:${Number(size)}px"`;
  return `<figure class="map-thumb-figure${box}"><a class="map-thumb${box}" data-theme="rock" href="${escapeHtml(href)}" data-link data-mini-map${points ? ' data-points' : ''}`
    + ` data-lat="${Number(lat)}" data-lng="${Number(lng)}" data-zoom="${Number(zoom)}"${dims} aria-label="${escapeHtml(label)}">${pin}</a>`
    + `<figcaption class="map-thumb-credit">© OpenStreetMap · CARTO</figcaption></figure>`;
}

// Page card: the Explore photo card as a link (Nearby strip, region and city grids).
export function pageCardHtml(g, ctx = {}){
  const meta = [[g.suburb, ctx.region].filter(Boolean).join(', '), ctx.distance].filter(Boolean).join(' · ');
  return `<a class="gym-card page-card" href="${escapeHtml(ctx.href)}" data-link>${thumbHtml(g, 'card')}`
    + `<span class="gym-card-body"><span class="gym-card-name">${primaryNameHtml(g)}</span>${localNameHtml(g, 'local-name--block')}`
    + `<span class="gym-card-meta tnum">${escapeHtml(meta)}</span>${hoursHtml(g, ctx, 'span', 'gym-card-hours')}<span class="gym-card-tags">${typeTagsHtml(g.types)}</span>${passSlotHtml(g, ctx)}</span></a>`;
}

// Place pages (ctx.facts): the day pass price, in the gym's own words. The slot is there from the start and stays empty
// (and takes no room) until the prices arrive; region-page.js fills it.
export const passText = text => text ? `<span class="visually-hidden">${th('gym.dayPass')}: </span>${escapeHtml(text)}` : '';
const passSlotHtml = (g, ctx) => ctx.facts ? `<span class="gym-pass tnum" data-pass-id="${escapeHtml(g.id)}">${passText(ctx.pass)}</span>` : '';

// Open gyms first, the rest after them in the same order. Closed and unknown stay mixed: unknown hours are not "closed".
const isOpen = i => !!(i.ctx.hours && i.ctx.hours.state === 'open');
export const openFirst = items => [...items.filter(isOpen), ...items.filter(i => !isOpen(i))];

// Page row: the dense row as a link (long lists on region/city pages, Me > Saved/Climbed). With ctx.facts it is taller and
// also says open or closed, the climbing types and the day pass price.
export function pageRowHtml(g, ctx = {}){
  const place = [g.suburb, ctx.region].filter(Boolean).join(' · ');
  const facts = ctx.facts ? `<span class="page-row-facts">${typeTagsHtml(g.types)}${passSlotHtml(g, ctx)}</span>` : '';
  return `<a class="page-row${ctx.facts ? ' page-row--facts' : ''}" href="${escapeHtml(ctx.href)}" data-link>${thumbHtml(g, 'row')}`
    + `<span class="gym-row-text"><span class="gym-row-name"><span class="gym-row-title">${primaryNameHtml(g)}</span>${localNameHtml(g, 'local-name--inline')}</span><span class="gym-row-meta">`
    + (ctx.facts ? `<span class="gym-row-place">${escapeHtml(place)}</span>${hoursHtml(g, ctx, 'span', 'gym-row-hours')}` : escapeHtml(place)) + `</span>${facts}</span>`
    + `${ctx.distance ? `<span class="gym-row-distance tnum">${escapeHtml(ctx.distance)}</span>` : ''}</a>`;
}

// The gym page (sec. 8.2). ctx: {crumbs, region, country, distance, saved, climbed, history, nearby: [{g, ctx}], metroLink: {name, total, href}, exploreHref}
export function gymPageHtml(g, ctx = {}){
  const photo = safeUrl(g.photo);
  // The public description; legacy gyms fall back to the few genuine lines in their research notes (provenance.js).
  const about = (typeof g.description === 'string' && g.description.trim()) || publicNotes(g.notes);
  const id = escapeHtml(g.id);
  const where = [g.suburb, ctx.region].filter(Boolean).join(', ');
  // One quiet line (sec. 10.2) + the editor-only note about their own latest proposal (sec. 10.4).
  const prov = ctx.provenance || { state: 'community-added', text: t('provenance.communityAdded') };
  const provenance = `<p class="provenance-line">${provenanceMarkHtml(prov.state)}${escapeHtml(prov.text)}</p>`
    + (ctx.myEdit && ctx.myEdit.status === 'pending' ? `<p class="provenance-line provenance-pending">${th('gym.editPending')}</p>` : '')
    + (ctx.myEdit && ctx.myEdit.status === 'rejected' ? `<p class="provenance-line provenance-rejected">${ctx.myEdit.rejection_reason ? th('gym.editRejectedReason', { reason: ctx.myEdit.rejection_reason }) : th('gym.editRejected')}</p>` : '');
  // Check in is the primary action (sec. 8.2, 11.1); after a check-in it reads "Checked in today" until 12 hours pass.
  const checkin = ctx.checkedIn
    ? `<button type="button" class="btn btn-secondary" disabled>${icon('check-circle', {size:'sm'})}<span class="label-long">${th('gym.checkedInToday')}</span><span class="label-short">${th('gym.checkedInShort')}</span></button>`
    : `<button type="button" class="btn btn-primary" data-page-action="checkin" data-spot-id="${id}">${icon('map-pin', {size:'sm'})}${th('nav.checkin')}</button>`;
  const actions = `<div class="gym-actions" role="group" aria-label="${th('gym.actionsAria')}">${checkin}`
    + `<button type="button" class="btn btn-secondary" data-page-action="save" data-spot-id="${id}" aria-pressed="${ctx.saved ? 'true' : 'false'}">${icon('bookmark-simple', {size:'sm'})}${th('gym.save')}</button>`
    + `<button type="button" class="btn btn-secondary" data-page-action="climbed" data-spot-id="${id}" aria-pressed="${ctx.climbed ? 'true' : 'false'}">${icon('check', {size:'sm'})}${th('gym.climbed')}</button>`
    + `<a class="btn btn-secondary" href="${escapeHtml(directionsUrl(g))}" target="_blank" rel="noopener noreferrer">${icon('navigation-arrow', {size:'sm'})}${th('gym.directions')}</a></div>`;
  // The one contribution prompt (sec. 8.2): only while the page has no photo and none of hours, website or day pass.
  // It opens the edit dialog at the hours field, so every field it names can be filled in there.
  const prompt = photo || hasPracticalInfo(g) ? '' : `<p class="contribute-prompt">${th('gym.promptLead')} <button type="button" class="link" data-page-action="edit" data-edit-focus="hours" data-spot-id="${id}">${th('gym.promptAction')}</button></p>`;
  const lastOn = ctx.history && ctx.history.last ? formatDate(ctx.history.last, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : '';   // session_date is a plain date
  const history = ctx.history && ctx.history.count ? `<section class="panel history-panel" aria-labelledby="historyTitle"><h2 class="panel-title" id="historyTitle">${th('gym.history')}</h2>`
    + `<p class="panel-row tnum">${th('gym.sessions', { count: Number(ctx.history.count) })}${lastOn ? ` · ${th('gym.lastOn', { date: lastOn })}` : ''}</p></section>` : '';
  const nearby = (ctx.nearby || []).length >= 1 ? `<section class="page-section" aria-labelledby="nearbyTitle"><h2 class="section-title" id="nearbyTitle">${th('gym.nearby')}</h2>`
    // Photo cards only when a nearby gym has a photo; four identical placeholders read as "nothing here" (audit).
    + (ctx.nearby.some(n => safeUrl(n.g.photo))
      ? `<div class="card-strip">${ctx.nearby.map(n => pageCardHtml(n.g, n.ctx)).join('')}</div>`
      : `<div class="page-list nearby-list">${ctx.nearby.map(n => pageRowHtml(n.g, n.ctx)).join('')}</div>`)
    + `</section>` : '';
  // One step from this gym to its whole city (the metro page): "All 22 gyms in Sydney" ("Both gyms in …" for two). Only
  // when the gym is in a metro that lists other gyms; the count is the metro page's own (gym-page.js metroLinkOf).
  const ml = ctx.metroLink;
  const metroLink = ml && ml.total >= 2 && ml.href && ml.name
    ? `<p class="metro-link"><a class="link" href="${escapeHtml(ml.href)}" data-link>${escapeHtml(ml.total === 2 ? t('gym.metroBoth', { name: ml.name }) : t('gym.metroAll', { count: ml.total, name: ml.name }))}</a></p>` : '';
  return `<article class="page gym-page">`
    + breadcrumbHtml(ctx.crumbs || [])
    // Share sits beside the name, not in the action row: four actions are what fits a phone (the tab bar's round Check in
    // covers a fifth, middle one). A compact icon button with the 44px hit area .btn-icon carries; no sign-in needed.
    + `<header class="gym-header"><div class="gym-heading"><div class="gym-title-row"><h1 class="page-title">${primaryNameHtml(g)}${localNameHtml(g, 'local-name--block local-name--title')}</h1>`
    + `<button type="button" class="btn btn-secondary btn-icon gym-share" data-page-action="share" data-spot-id="${id}" aria-label="${th('gym.shareAria', { name: g.name })}" title="${th('gym.share')}">${icon('share-network', {size:'sm'})}</button></div>`
    + `<p class="gym-meta"><span class="gym-meta-tags">${typeTagsHtml(g.types)}</span><span>${escapeHtml(where)}</span>${ctx.distance ? `<span class="tnum">${escapeHtml(ctx.distance)}</span>` : ''}</p>`
    + provenance + prompt + `</div></header>`
    + `${photo ? `<img class="gym-hero gym-photo" src="${escapeHtml(photo)}" alt="${escapeHtml(primaryName(g))}" referrerpolicy="no-referrer">` : ''}`
    + `<div class="gym-layout"><div class="gym-main">`
    + `${about ? `<section class="page-section" aria-labelledby="aboutTitle"><h2 class="section-title" id="aboutTitle">${th('gym.about')}</h2><p class="prose">${escapeHtml(about)}</p></section>` : ''}`
    + facilitiesHtml(g) + visitorHtml(g)
    + nearby + metroLink
    + `<section class="page-section" aria-labelledby="communityTitle"><h2 class="section-title" id="communityTitle">${th('gym.community')}</h2>`
    + `<p class="section-note">${escapeHtml(t(g.community ? 'gym.communityAdded' : 'gym.communityListed'))} ${th('gym.communityNote')}</p>`
    + `<div class="community-actions"><button type="button" class="btn btn-secondary btn-sm" data-page-action="edit" data-spot-id="${id}">${icon('pencil-simple', {size:'sm'})}${th('gym.suggestEdit')}</button>`
    + `<button type="button" class="btn btn-tertiary btn-sm" data-page-action="report" data-spot-id="${id}">${icon('flag', {size:'sm'})}${th('gym.report')}</button>`
    // Moderators only: "Verified" = confirmed by a moderator (sec. 10.1). RLS enforces it; this only shows the control.
    + `${ctx.isModerator ? `<button type="button" class="btn btn-tertiary btn-sm" data-page-action="${g.verified_at ? 'unverify' : 'verify'}" data-spot-id="${id}">${icon('check-circle', {size:'sm'})}${escapeHtml(t(g.verified_at ? 'gym.unverify' : 'gym.verify'))}</button>` : ''}</div></section>`
    + `</div><aside class="gym-aside"><section class="panel essentials" aria-labelledby="essentialsTitle"><h2 class="panel-title" id="essentialsTitle">${th('gym.essentials')}</h2>`
    + essentialsRowsHtml(g, ctx.hours || {}) + essentialsSourceHtml(g)
    + `<div class="essentials-address"><div class="essentials-address-text">${localAddressHtml(g)}<p class="panel-row">${escapeHtml(g.address || where)}</p>${addressActionsHtml(g)}</div>`
    + mapThumbHtml({ lat: g.lat, lng: g.lng, zoom: 14, size: 120, href: ctx.exploreHref || '/', label: t('map.showOn', { name: g.name || t('map.thisGym') }), types: g.types })
    + `</div></section>${history}</aside></div>${actions}</article>`;   // actions last: beside the title on desktop, sticky at the bottom on phones
}

// ===== Regions (sec. 6.1: countries -> regions -> cities, each a page) =================================================
const countLabel = n => t('common.gymCount', { count: Number(n) });

// Tiles: a place name with its gym count (countries on /in, regions on a country page, cities on a region page).
export function tileGridHtml(items){
  return `<ul class="place-tiles">${items.map(t => `<li><a class="place-tile" href="${escapeHtml(t.href)}" data-link>`
    + `<span class="place-tile-name">${escapeHtml(t.label)}</span><span class="place-tile-count tnum">${escapeHtml(countLabel(t.count))}</span></a></li>`).join('')}</ul>`;
}

// Gyms of a place: photo cards for a first look, dense rows once there are more than 20 (DNA #2).
export const CARD_LIMIT = 20;
export function gymCollectionHtml(items){
  if(!items.length) return '';
  return items.length > CARD_LIMIT
    ? `<div class="page-list">${items.map(i => pageRowHtml(i.g, i.ctx)).join('')}</div>`
    : `<div class="card-grid">${items.map(i => pageCardHtml(i.g, i.ctx)).join('')}</div>`;
}

// Page header art (sec. 13A): decorative flat-vector scenes (assets/art/, from design/tools/page_art.py), no character.
// Only these names exist; the page title below carries the meaning, so the image is hidden from assistive tech.
const PAGE_ART = new Set(['regions-wall', 'log-still-life', 'me-shelf']);
export function pageArtHtml(name){
  return PAGE_ART.has(name) ? `<div class="page-art" aria-hidden="true"><img src="assets/art/${name}.svg" alt="" width="1260" height="540" decoding="async"></div>` : '';
}

// /in: a search field over countries, regions, cities and gyms, then every country with gyms grouped by continent. The
// continents start collapsed (real-phone test 2026-09-28: the fully expanded list was far too long on a phone); each
// summary says how many countries and gyms it holds. groups: [{title, items: tiles}]
// The map tile on the Regions index (Panda-inspired, sec. 12.2 tier 3b): the city-map deer, a line for travellers and a
// link to the map. The only character on the page (the header art is a scene without one).
export function regionsMapTileHtml(total){
  return `<a class="regions-map-tile" href="/" data-link>${companionArt('map', 80)}<span class="regions-map-text"><strong class="regions-map-title">${th('regions.mapTileTitle')}</strong>`
    + `<span class="regions-map-sub">${escapeHtml(t('regions.mapTileSub', { gyms: countLabel(total) }))}</span></span>`
    + `<span class="btn btn-primary btn-sm regions-map-cta">${th('regions.mapTileCta')}${icon('caret-right', {size:'sm'})}</span></a>`;
}

export function regionsIndexHtml(groups, total){
  const countries = groups.reduce((n, g) => n + g.items.length, 0);
  return `<article class="page place-page regions-page">${pageArtHtml('regions-wall')}<header class="place-header"><h1 class="page-title">${th('nav.regions')}</h1>`
    + `<p class="place-meta tnum">${escapeHtml(t('regions.metaLine', { gyms: countLabel(total), countries: t('regions.countryCount', { count: countries }) }))}</p></header>`
    + `<form class="regions-search" role="search" data-page-form="region-search"><label class="visually-hidden" for="regionSearch">${th('regions.searchLabel')}</label>`
    + `${icon('magnifying-glass', {size:'sm'})}<input class="input" type="search" id="regionSearch" autocomplete="off" enterkeyhint="search" placeholder="${th('regions.searchPlaceholder')}"></form>`
    + `<div class="regions-results" id="regionResults" aria-live="polite"></div>`
    + regionsMapTileHtml(total)
    + `<div class="regions-browse" id="regionBrowse">`
    + groups.map(g => `<details class="page-section region-continent"><summary class="region-continent-summary">${icon('caret-right', {size:'sm'})}`
      + `<h2 class="section-title">${escapeHtml(g.title)}</h2><span class="region-continent-count tnum">${escapeHtml(t('regions.continentLine', { countries: t('regions.countryCount', { count: g.items.length }), gyms: countLabel(g.items.reduce((n, x) => n + x.count, 0)) }))}</span></summary>`
      + `${tileGridHtml(g.items)}</details>`).join('')
    + `</div></article>`;
}

// /in search results. items: [{kind: country|region|city|gym, label, secondary, href, count}] (region-page.js ranks them).
const PLACE_KIND = { country: 'place.country', region: 'place.region', city: 'place.city', gym: 'place.gym' };
const placeKind = kind => (PLACE_KIND[kind] ? t(PLACE_KIND[kind]) : '');
export function regionSearchResultsHtml(query, items){
  if(!String(query || '').trim()) return '';
  if(!items.length) return `<p class="empty-state regions-empty">${th('regions.empty', { query: String(query).trim() })}</p>`;
  return `<ul class="page-list regions-hits">` + items.map(i => `<li><a class="page-row regions-hit" href="${escapeHtml(i.href)}" data-link>`
    + `<span class="gym-row-text"><span class="gym-row-title">${escapeHtml(i.label)}</span><span class="gym-row-meta">${escapeHtml([placeKind(i.kind), i.secondary].filter(Boolean).join(' · '))}</span></span>`
    + (i.kind === 'gym' ? '' : `<span class="gym-row-distance tnum">${escapeHtml(countLabel(i.count))}</span>`) + `</a></li>`).join('') + `</ul>`;
}

// A region page's meta line: each kind counted as what it is. Metros are cities; the suburbs of gyms outside every metro are
// "areas" ("other areas" once there are cities), never cities: "28 gyms · 1 city · 6 other areas".
export function regionMeta({ gyms, cities = 0, areas = 0 }){
  return [t('common.gymCount', { count: gyms }), cities ? t('place.cityCount', { count: cities }) : '',
    areas ? t(cities ? 'place.otherAreaCount' : 'place.areaCount', { count: areas }) : ''].filter(Boolean).join(' · ');
}

// Country / region / city page. p: {crumbs, title, meta, tilesTitle, tiles | tileSections: [{title, tiles}], gymsTitle,
// gyms: [{g, ctx}], map: mapThumbHtml args}. A region page has two tile sections: its metros ("Cities"), then "Other areas".
export function placePageHtml(p){
  const sections = p.tileSections || [{ title: p.tilesTitle, tiles: p.tiles }];
  const tiles = sections.filter(s => s.tiles && s.tiles.length).map((s, i) => {
    const id = escapeHtml('tilesTitle' + (i || ''));
    return `<section class="page-section" aria-labelledby="${id}"><h2 class="section-title" id="${id}">${escapeHtml(s.title)}</h2>${tileGridHtml(s.tiles)}</section>`;
  }).join('');
  // Says why the order is not alphabetical; only when some gyms are open and some are not (or not known).
  const open = (p.gyms || []).filter(isOpen).length;
  const orderNote = open && open < p.gyms.length ? `<p class="place-order">${th('place.openFirst')}</p>` : '';
  const gyms = p.gyms && p.gyms.length ? `<section class="page-section" aria-labelledby="gymsTitle"><h2 class="section-title" id="gymsTitle">${escapeHtml(p.gymsTitle || t('place.gyms'))}</h2>${orderNote}${gymCollectionHtml(p.gyms)}</section>` : '';
  return `<article class="page place-page">${breadcrumbHtml(p.crumbs || [])}`
    + `<header class="place-header"><h1 class="page-title">${escapeHtml(p.title)}</h1><p class="place-meta tnum">${escapeHtml(p.meta)}</p></header>`
    + `<div class="place-layout"><div class="place-main">${tiles}${gyms}</div>`
    + `<aside class="place-aside">${p.map ? mapThumbHtml({ ...p.map, wide: true, points: true }) : ''}`
    + `${p.map ? `<p class="place-map-link"><a class="btn btn-secondary btn-sm" href="${escapeHtml(p.map.href)}" data-link>${icon('map-trifold', {size:'sm'})}${th('place.browseMap')}</a></p>` : ''}</aside></div></article>`;
}

// ===== Log (/log) and Me (/me) =========================================================================================
// Month and weekday names come from Intl in the interface language (UTC dates: no time-zone drift); 1 Jan 2024 is a Monday.
const monthName = (y, m, opts = {}) => formatDate(new Date(Date.UTC(y, m, 1)), { month: 'long', timeZone: 'UTC', ...opts });
const weekdayName = (i, weekday) => formatDate(new Date(Date.UTC(2024, 0, 1 + i)), { weekday, timeZone: 'UTC' });
const pad = n => String(n).padStart(2, '0');

// Month calendar (weeks start on Monday); days with sessions are marked. counts: Map('YYYY-MM-DD' -> sessions).
// companion: the calendar deer beside the title (sec. 12.2 tier 3b), only for the month that holds today.
// rest: after a quiet week the resting deer takes that slot and a short line follows the title (never both deer).
export function calendarHtml(year, month, counts = new Map(), today = '', { companion = false, rest = false } = {}){
  const y = Number(year), m = Number(month);
  const first = new Date(Date.UTC(y, m, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const cells = Array.from({ length: lead }, () => '<td></td>');
  // Plain concatenation: every part is a number, a fixed class or day name, or the escaped label.
  for(let d = 1; d <= days; d++){
    const key = y + '-' + pad(m + 1) + '-' + pad(d);
    const n = Number(counts.get(key)) || 0;
    const cls = ['cal-day', n ? 'has-session' : '', key === today ? 'is-today' : ''].filter(Boolean).join(' ');
    const label = formatDate(new Date(Date.UTC(y, m, d)), { month: 'long', day: 'numeric', timeZone: 'UTC' }) + (n ? t('common.listSep') + t('log.count', { count: n }) : '');
    cells.push('<td><span class="' + cls + '" aria-label="' + escapeHtml(label) + '">' + d + '</span></td>');
  }
  while(cells.length % 7) cells.push('<td></td>');
  const rows = [];
  for(let i = 0; i < cells.length; i += 7) rows.push('<tr>' + cells.slice(i, i + 7).join('') + '</tr>');
  const head = Array.from({ length: 7 }, (_, i) => '<th scope="col" abbr="' + escapeHtml(weekdayName(i, 'long')) + '">' + escapeHtml(weekdayName(i, 'narrow')) + '</th>').join('');
  // The calendar deer, or the resting deer (and its line) after a quiet week: one character either way, current month only.
  const now = companion && today.startsWith(y + '-' + pad(m + 1) + '-');
  const deer = now ? companionArt(rest ? 'rest' : 'calendar', 56) : '';
  const restNote = now && rest ? `<p class="calendar-rest">${th('log.restDay')}</p>` : '';
  return `<section class="panel calendar" aria-labelledby="calTitle"><div class="calendar-head">${deer}<h2 class="panel-title" id="calTitle">${escapeHtml(monthName(y, m, { year: 'numeric' }))}</h2>`
    + `<div class="calendar-nav"><button type="button" class="btn btn-tertiary btn-icon btn-sm" data-page-action="cal-prev" aria-label="${th('log.prevMonth')}">${icon('arrow-left', {size:'sm'})}</button>`
    + `<button type="button" class="btn btn-tertiary btn-icon btn-sm" data-page-action="cal-next" aria-label="${th('log.nextMonth')}">${icon('caret-right', {size:'sm'})}</button></div></div>`
    + restNote + `<table class="calendar-grid"><thead><tr>${head}</tr></thead><tbody>${rows.join('')}</tbody></table></section>`;
}

// A quiet week: sessions exist, but none dated in the last 7 days (today and the 6 days before; a future date counts as recent).
// dates: 'YYYY-MM-DD' strings; today: 'YYYY-MM-DD'. No sessions at all is not a quiet week (the first-run art covers it).
export function isQuietWeek(dates, today){
  const list = [...(dates || [])].map(String);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(today));
  if(!list.length || !m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) - 6));
  const cutoff = d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  return !list.some(k => k >= cutoff);
}

// /log. p: {signedIn, count, calendar (calendarHtml), sessions (logbook.js sessionsHtml)}
export function logPageHtml(p){
  if(!p.signedIn) return `<article class="page log-page">${pageArtHtml('log-still-life')}<header class="place-header"><h1 class="page-title">${th('nav.log')}</h1>`
    + `<p class="place-meta">${th('log.intro')}</p></header>`
    + `<p class="page-cta"><button type="button" class="btn btn-primary" data-page-action="sign-in">${th('log.signInCta')}</button></p></article>`;
  return `<article class="page log-page"><header class="page-header-row"><div><h1 class="page-title">${th('nav.log')}</h1>`
    + `<p class="place-meta tnum">${th('log.count', { count: Number(p.count) })}</p></div>`
    + `<button type="button" class="btn btn-primary" data-page-action="log-session">${icon('plus', {size:'sm'})}${th('log.title')}</button></header>`
    + `<div class="log-layout"><section class="log-sessions" aria-label="${th('log.sessionsAria')}"><div class="session-list">${p.sessions}</div></section>${p.calendar}</div></article>`;
}

// /me and /me/saved, /me/climbed. p: {signedIn, section, saved: [{g, ctx}], climbed: [...], isModerator, pendingCount}
// /me "Language": the same picker as the top bar (main.js listens to every select[data-lang-picker]).
export function languageSectionHtml(){
  return `<section class="page-section" aria-labelledby="langTitle"><h2 class="section-title" id="langTitle">${th('lang.section')}</h2>`
    + `<p class="place-meta" id="langHelp">${th('lang.help')}</p><label class="field lang-field"><span class="field-label">${th('lang.label')}</span>`
    + `<select class="input" data-lang-picker aria-describedby="langHelp">${languageOptionsHtml()}</select></label></section>`;
}
// /me "Map": a Dark map on/off button (aria-pressed); light is the default. Stored on this device (main.js handles
// [data-map-style-toggle] clicks and confirms with a toast that links to the map, since /me itself shows no map).
export function mapStyleSectionHtml(style){
  const dark = style === 'dark';
  return `<section class="page-section" aria-labelledby="mapStyleTitle"><h2 class="section-title" id="mapStyleTitle">${th('mapStyle.section')}</h2>`
    + `<p class="place-meta" id="mapStyleHelp">${th('mapStyle.help')}</p>`
    + `<button type="button" class="btn btn-secondary" data-map-style-toggle aria-pressed="${dark ? 'true' : 'false'}" aria-describedby="mapStyleHelp">${icon('map-trifold', {size:'sm'})}${th('mapStyle.toggle')}<span class="btn-state" data-map-style-state aria-hidden="true">${dark ? th('mapStyle.stateOn') : th('mapStyle.stateOff')}</span></button></section>`;
}

export function mePageHtml(p){
  // One character appearance per screen (sec. 12.2): the seal steps aside while the first-run backpacker is shown.
  const firstRun = !!p.signedIn && p.section !== 'climbed' && !(p.saved || []).length && !(p.climbed || []).length;
  // The one-time high-five card (first approved contribution, 2026-11-28) is the character while it shows: first-run art,
  // the medal and the seal all step aside.
  const highFive = !!p.signedIn && !!p.highFive && !!p.community;
  // The medal beside points (sec. 12.2 tier 3b) is this screen's character when shown: never with first-run art, and the seal steps aside.
  const medal = !firstRun && !highFive && !!p.community && p.community.points !== null && p.community.points !== undefined;
  // Page order (owner 2026-11-28): Me, Account, Saved/Climbed/Passport, contributions, Language, Map, Delete account,
  // and About / Privacy / Terms at the very bottom. Signed out: Me, sign in, Language, Map, About / Privacy / Terms.
  const settings = languageSectionHtml() + mapStyleSectionHtml(p.mapStyle === 'dark' ? 'dark' : 'light');
  const links = `<section class="page-section me-brand" aria-labelledby="aboutMeTitle">${firstRun || medal || highFive ? '' : sealSvg()}<div><h2 class="section-title" id="aboutMeTitle">Bouldeer</h2><p class="me-links">`
    + `<a class="link link-quiet" href="${escapeHtml(pagePath('about'))}">${th('me.about')}</a><a class="link link-quiet" href="${escapeHtml(pagePath('privacy'))}">${th('me.privacy')}</a>`
    + `<a class="link link-quiet" href="${escapeHtml(pagePath('terms'))}">${th('me.terms')}</a></p></div></section>`;
  if(!p.signedIn) return `<article class="page me-page">${pageArtHtml('me-shelf')}<header class="place-header"><h1 class="page-title">${th('me.title')}</h1>`
    + `<p class="place-meta">${th('me.signedOutIntro')}</p></header>`
    + `<p class="page-cta"><button type="button" class="btn btn-primary" data-page-action="sign-in">${th('auth.signIn')}</button></p>` + settings + `${links}</article>`;
  const section = p.section === 'climbed' ? 'climbed' : 'saved';
  const items = section === 'climbed' ? p.climbed : p.saved;
  const tab = (key, label, n) => `<a class="tab" href="/me/${key}" data-link${key === section ? ' aria-current="page"' : ''}>${escapeHtml(label)} <span class="tnum">${Number(n)}</span></a>`;
  const empty = t(section === 'climbed' ? 'me.emptyClimbed' : 'me.emptySaved');
  // The backpacker only on a true first run: nothing saved and nothing climbed yet (sec. 12.2; never on repeat empties).
  const art = firstRun && !highFive ? firstRunArt('saved') : '';
  const pending = p.isModerator ? `<a class="btn btn-secondary" href="/mod" data-link>${th('me.pendingReview')}${p.pendingCount ? ` <span class="tnum">(${Number(p.pendingCount)})</span>` : ''}</a>` : '';
  const contributions = meContributionsHtml(p.community, { medal, highFive });
  return `<article class="page me-page"><header class="place-header"><h1 class="page-title">${th('me.title')}</h1></header>`
    + `<section class="page-section me-account" aria-labelledby="accountTitle"><h2 class="section-title" id="accountTitle">${th('me.account')}</h2><div class="me-actions">`
    + `<button type="button" class="btn btn-secondary" data-page-action="add-gym">${icon('plus', {size:'sm'})}${th('topbar.addGym')}</button>${pending}`
    + `<button type="button" class="btn btn-tertiary" data-page-action="sign-out">${th('auth.signOut')}</button></div></section>`
    + `<nav class="tabs me-tabs" aria-label="${th('me.tabsAria')}">${tab('saved', t('me.saved'), p.saved.length)}${tab('climbed', t('me.climbed'), p.climbed.length)}<a class="tab" href="/me/passport" data-link>${th('me.passport')}</a></nav>`
    + (items.length ? `<div class="page-list">${items.map(i => pageRowHtml(i.g, i.ctx)).join('')}</div>` : `<div class="empty-state me-empty">${art}<p>${escapeHtml(empty)}</p></div>`)
    + contributions + settings + deleteAccountHtml() + `${links}</article>`;
}

// Delete account (Privacy Policy, "Deleting your account"): folded away, says exactly what goes and what stays, and the
// destructive button only works once the box is ticked. The button is .btn-danger, never primary (DESIGN.md).
export function deleteAccountHtml(){
  return `<section class="page-section me-delete"><details class="me-delete-details"><summary class="me-delete-summary">${th('me.deleteAccount')}</summary>`
    + `<div class="me-delete-body"><p>${th('me.deleteIntro')}</p><ul class="me-delete-list"><li>${th('me.deleteRemoves')}</li><li>${th('me.deleteKeeps')}</li></ul>`
    + `<label class="check-row"><input type="checkbox" data-delete-confirm> ${th('me.deleteConfirm')}</label>`
    + `<p class="me-delete-actions"><button type="button" class="btn btn-secondary btn-danger" data-page-action="delete-account" disabled>${th('me.deleteButton')}</button></p>`
    + `<p class="field-hint" id="deleteHint" role="status" aria-live="polite"></p></div></details></section>`;
}

// /me "Your contributions" (sec. 10.2, 10.5, 10.6): display name, points and level, own submissions in review or not
// accepted (with the moderator's reason). c: {displayName, points|null, level, contributor, submissions: [{kind, name, status, reason}]}
export function meContributionsHtml(c, { medal = false, highFive = false } = {}){
  if(!c) return '';
  const points = c.points === null ? '' : `<p class="me-points tnum"><strong>${escapeHtml(formatNumber(Number(c.points)))}</strong> ${th('me.pointsLevel', { level: Number(c.level) })}${escapeHtml(c.contributor ? ' · ' + t('me.contributor') : '')}</p>`;
  // Before the profiles table exists (migration 20260926084510 not applied) the name cannot be saved: say so, disabled.
  const unavailable = c.profilesAvailable === false;
  const form = `<form class="me-name" data-page-form="display-name" novalidate><label class="field-label" for="displayName">${th('me.displayName')}</label>`
    + `<div class="me-name-row"><input class="input" id="displayName" name="displayName" maxlength="40" autocomplete="nickname" value="${escapeHtml(c.displayName)}"${unavailable ? ' disabled' : ''}>`
    + `<button type="submit" class="btn btn-secondary"${unavailable ? ' disabled' : ''}>${th('common.save')}</button></div>`
    + `<p class="form-hint" id="displayNameHint" aria-live="polite">${escapeHtml(t(unavailable ? 'me.nameHintOff' : 'me.nameHint'))}</p></form>`;
  const subs = (c.submissions || []).map(s => `<li class="me-submission"><span class="me-submission-name">${escapeHtml(t(s.kind === 'edit' ? 'me.subEdit' : 'me.subNew', { name: s.name }))}</span>`
    + ` <span class="${s.status === 'pending' ? 'provenance-pending' : 'provenance-rejected'}">${escapeHtml(t(s.status === 'pending' ? 'me.inReview' : 'me.notAccepted'))}</span>`
    + `${s.status === 'rejected' && s.reason ? `<span class="me-submission-reason">${escapeHtml(s.reason)}</span>` : ''}</li>`).join('');
  const card = highFive ? `<div class="me-highfive">${companionArt('highfive', 72)}<div><p class="me-highfive-title">${th('me.highFiveTitle')}</p><p class="me-highfive-body">${th('me.highFiveBody')}</p></div></div>` : '';
  return `<section class="page-section" aria-labelledby="contribTitle"><h2 class="section-title" id="contribTitle">${th('me.contributions')}</h2>`
    + card + (medal && points ? `<div class="me-points-row">${companionArt('medal', 56)}${points}</div>` : points) + form + (subs ? `<ul class="me-submissions">${subs}</ul>` : '') + `</section>`;
}

export function notFoundHtml(what = 'page'){
  const title = t(what === 'gym' ? 'notFound.gym' : what === 'place' ? 'notFound.place' : 'notFound.page');
  return `<article class="page page-empty">${emptyArt('error')}<h1 class="page-title">${escapeHtml(title)}</h1>`
    + `<p class="section-note">${th('notFound.hint')}</p><p><a class="btn btn-secondary" href="/" data-link>${th('notFound.back')}</a></p></article>`;
}

export function pageSkeletonHtml(){
  return '<article class="page" aria-busy="true"><div class="skeleton-title" aria-hidden="true"></div>'
    + Array.from({length: 4}, () => '<div class="skeleton-row" aria-hidden="true"><span></span><span></span></div>').join('') + '</article>';
}

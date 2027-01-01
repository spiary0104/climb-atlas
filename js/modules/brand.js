// Bouldeer brand marks (docs/DESIGN.md sec. 1A): the BOULDEER seal as inline SVG. Pure (no DOM, no appState).
// The seal is the one mark that frames everything you collect: the lettered seal on /me now, stamps and share cards in
// Phase 5. Colour version: fawn-cream disc, ink object ring, the colour head (assets/mascot/head.svg). Mono version:
// single stamp ink with the stamp head (assets/mascot/stamp-head.svg). "BOULDEER" is live Fraunces on an arc
// (textPath, baseline radius 41.5: centred between the rings), so it needs the page's fonts; at avatar size the lettering is dropped (see .avatar.mascot--avatar).
import { escapeHtml } from './html-safe.js';
import { t } from './i18n.js';

let seq = 0;

// First-run art (sec. 12.2 tier 4): full-body poses, flat-vector traces of design/mascot/deer, at spot size (96px max),
// decorative (the empty state's text carries the meaning). Only these kinds exist; anything else renders nothing.
// field-notes (2026-10-03) on a first-run /me; the backpacker on a first-ever Explore visit (sec. 7.10); the waving deer on
// the one-time welcome after a new account's first sign-in (welcome-html.js) and on the first-visit card (list-html.js introHtml).
const FIRST_RUN = { log: 'chalking-up', saved: 'field-notes', passport: 'traveller-passport', explore: 'backpacker', intro: 'wave-badge', welcome: 'wave-badge' };
export function firstRunArt(kind){
  const pose = Object.hasOwn(FIRST_RUN, kind) ? FIRST_RUN[kind] : null;   // own keys only (not constructor, toString...)
  return pose ? `<img class="mascot mascot--spot" src="assets/mascot/${pose}.svg" alt="" width="96" height="96" loading="lazy">` : '';
}

// Companion art (sec. 12.2 tier 3b, 2026-11-22, Panda-inspired): four placements the owner allowed beyond first run, each
// the only character on its screen, 96px max, decorative (the surface's text carries the meaning):
//   calendar  beside the Log month title while the current month is shown      (calendar-today)
//   map       the "see every gym on the map" tile on the Regions index          (city-map)
//   medal     beside points and level on /me (the seal steps aside)             (medal)
//   wave      heading the START sheet (not the sign-in dialog)                  (wave-badge)
// Three more (owner decision 2026-11-28), same rules:
//   highfive  the one-time card on /me after a first approved contribution (the medal and seal step aside)   (badge-first-contribution, 2026-12-24)
//   rest      the Log calendar's companion after a quiet week (replaces calendar-today)                      (rest-day)
//   pin       the /add confirmation once a gym is sent for review                                            (pin-drop)
const COMPANION = { calendar: 'calendar-today', map: 'city-map', medal: 'medal', wave: 'wave-badge', highfive: 'badge-first-contribution', rest: 'rest-day', pin: 'pin-drop' };
export function companionArt(kind, size = 96){
  const pose = Object.hasOwn(COMPANION, kind) ? COMPANION[kind] : null;
  const px = Math.min(96, Math.max(24, Number(size) || 96));
  return pose ? `<img class="mascot mascot--companion mascot--${pose}" src="assets/mascot/${pose}.svg" alt="" width="${Number(px)}" height="${Number(px)}" loading="lazy">` : '';
}

// Empty and error screens (sec. 12.2 tier 4b, owner decision 2026-12-24): one deer per situation, decorative (the text says
// what happened and the button says what to do). results = nothing matches a search or the filters; area = no gyms in the
// visible map; offline = the banner over the saved list; error = page, gym or place not found.
const EMPTY = { results: 'empty-no-results', area: 'empty-no-gyms-in-view', offline: 'empty-offline', error: 'empty-error' };
export function emptyArt(kind, size = 96){
  const pose = Object.hasOwn(EMPTY, kind) ? EMPTY[kind] : null;
  const px = Math.min(96, Math.max(24, Number(size) || 96));
  return pose ? `<img class="mascot mascot--empty" src="assets/mascot/${pose}.svg" alt="" width="${Number(px)}" height="${Number(px)}">` : '';
}

// Milestone art (sec. 12.3): the one sheet where the art may break an edge at 160px. A badge per milestone (2026-12-24).
// Decorative; the sheet's title carries the meaning.
const MILESTONE = {
  first: 'badge-first-check-in', abroad: 'badge-first-abroad', country: 'badge-new-country', grade: 'badge-new-top-grade',
  'gyms-bronze': 'badge-gyms-bronze', 'gyms-silver': 'badge-gyms-silver', 'gyms-gold': 'badge-gyms-gold',
};
export function milestoneArt(pose){
  const file = Object.hasOwn(MILESTONE, pose) ? MILESTONE[pose] : MILESTONE.first;
  return `<img class="mascot mascot--milestone milestone-art" src="assets/mascot/${file}.svg" alt="" width="160" height="160">`;
}

// The passport's badges (sec. 11.3, 12.2 tier 3c): the milestone art once earned, its outline (badge-locked-*) until then.
// Decorative: the name and "Earned" or what it takes stand beside it. Unknown kinds render nothing.
const BADGES = { ...MILESTONE, contribution: 'badge-first-contribution' };
export function badgeArt(kind, earned){
  if(!Object.hasOwn(BADGES, kind)) return '';
  const file = earned ? BADGES[kind] : BADGES[kind].replace('badge-', 'badge-locked-');
  return `<img class="badge-art" src="assets/mascot/${file}.svg" alt="" width="96" height="96" loading="lazy">`;
}

// Illustrated city stamps (sec. 11.4, 2026-12-24): passport art for thirteen cities, keyed country:metro slug (metros.js; Hong Kong, a city-state without a metro, by passport.js). The art
// has a blank band; name and date are set into it. Units are the art's 1024 artboard: view = the file's viewBox,
// nameY / dateY = baselines, width / dateWidth = the room for each line.
const CITY_STAMPS = {
  'DE:berlin':   { file: 'stamp-berlin',   view: [10, 10, 1002, 1002], nameY: 872, dateY: 928, width: 780, dateWidth: 700 },
  'GB:london':   { file: 'stamp-london',   view: [14, 12, 990, 992],   nameY: 788, dateY: 880, width: 560, dateWidth: 430 },
  'US:new-york': { file: 'stamp-new-york', view: [62, 4, 896, 1020],   nameY: 812, dateY: 906, width: 600, dateWidth: 330 },
  'KR:seoul':    { file: 'stamp-seoul',    view: [38, 38, 944, 946],   nameY: 838, dateY: 896, width: 740, dateWidth: 680 },
  'CN:shanghai': { file: 'stamp-shanghai', view: [56, 0, 910, 1024],   nameY: 775, dateY: 817, width: 680, dateWidth: 640 },
  'AU:sydney':   { file: 'stamp-sydney',   view: [8, 114, 1000, 828],  nameY: 768, dateY: 858, width: 690, dateWidth: 390 },
  'JP:tokyo':    { file: 'stamp-tokyo',    view: [8, 10, 1002, 996],   nameY: 846, dateY: 898, width: 500, dateWidth: 400 },
  'CN:beijing':    { file: 'stamp-beijing', view: [12, 14, 992, 1002], nameY: 834, dateY: 888, width: 540, dateWidth: 360 },
  'CN:guangzhou':  { file: 'stamp-guangzhou', view: [18, 18, 986, 990], nameY: 850, dateY: 906, width: 520, dateWidth: 380 },
  'CN:shenzhen':   { file: 'stamp-shenzhen', view: [98, 16, 826, 1004], nameY: 838, dateY: 900, width: 620, dateWidth: 500 },
  'CN:chengdu':    { file: 'stamp-chengdu', view: [8, 10, 1002, 996], nameY: 832, dateY: 884, width: 490, dateWidth: 330 },
  'HK:hong-kong':  { file: 'stamp-hong-kong', view: [12, 14, 994, 1002], nameY: 864, dateY: 914, width: 480, dateWidth: 300 },
  'FR:paris':      { file: 'stamp-paris', view: [114, 14, 792, 996], nameY: 888, dateY: 938, width: 600, dateWidth: 480 },
};
export const cityStamp = key => Object.hasOwn(CITY_STAMPS, key) ? CITY_STAMPS[key] : null;

// The antler crest (assets/brand/antlers.svg), drawn small at the foot of the seal.
const CREST = '<path d="M47 58 C40 50 30 42 23 32 C19 25 17 18 17 8"/><path d="M25 35 C19 32 12 29 7 22"/><path d="M29 40 C31 32 33 26 33 17"/>'
  + '<path d="M53 58 C60 50 70 42 77 32 C81 25 83 18 83 8"/><path d="M75 35 C81 32 88 29 93 22"/><path d="M71 40 C69 32 67 26 67 17"/>';

export function sealSvg({ mono = false, label = 'Bouldeer' } = {}){
  const n = ++seq, arc = 'sealArc' + n, clip = 'sealClip' + n;
  const head = mono
    ? '<image href="assets/mascot/stamp-head.svg" x="30" y="36" width="60" height="51"/>'
    : `<image href="assets/mascot/head.svg" x="28" y="27" width="64" height="64" clip-path="url(#${clip})"/>`;
  return `<svg class="seal${mono ? ' seal--mono' : ''}" viewBox="0 0 120 120" role="img" aria-label="${escapeHtml(t('brand.sealAria', { name: label }))}" focusable="false">`
    + `<defs><path id="${arc}" d="M 18.5 60 A 41.5 41.5 0 0 1 101.5 60"/><clipPath id="${clip}"><circle cx="60" cy="60" r="35"/></clipPath></defs>`
    + '<circle class="seal-disc" cx="60" cy="60" r="57"/><circle class="seal-inner" cx="60" cy="60" r="36"/>'
    + `<text class="seal-text" font-size="13" letter-spacing="2.6"><textPath href="#${arc}" startOffset="50%" text-anchor="middle">BOULDEER</textPath></text>`
    + `<g class="seal-mark" transform="translate(49 99) scale(0.22)">${CREST}</g>`
    + head + '</svg>';
}

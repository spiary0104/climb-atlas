// Static regression checks over the source tree: no inline handlers / window.__ globals, explicit modal-close markers,
// destructive buttons are not close buttons, and every interpolation in HTML-building templates is escaped or allow-listed.
//   node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const modDir = path.join(ROOT, 'js', 'modules');
const moduleFiles = fs.readdirSync(modDir).filter((f) => f.endsWith('.js')).map((f) => 'js/modules/' + f);
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');

test('no inline event handlers or window.__ globals anywhere in the app', () => {
  for (const f of [...moduleFiles, 'js/main.js', 'js/auth.js', 'index.html', 'about.html']) {
    const src = stripComments(read(f));
    assert.ok(!/\bon(click|error|load|mouseover|focus|change|input|submit|keydown)\s*=\s*["'{]/i.test(src), 'inline handler in ' + f);
    assert.ok(!/window\.__\w+/.test(src), 'window.__ global in ' + f);
    assert.ok(!/javascript:/i.test(src), 'javascript: URL in ' + f);
  }
});

test('index.html: every modal has a data-modal-close control, and only non-destructive secondary/tertiary .btn controls carry it', () => {
  const html = read('index.html');
  const modals = [...html.matchAll(/<div class="modal-backdrop[^"]*" id="(\w+)">([\s\S]*?)(?=<div class="modal-backdrop|<script|$)/g)];
  assert.ok(modals.length >= 7, 'expected the 7 dialogs, found ' + modals.length);
  for (const [, id, body] of modals) {
    const closers = [...body.matchAll(/<button[^>]*data-modal-close[^>]*>/g)].map((m) => m[0]);
    assert.ok(closers.length >= 1, id + ' has no data-modal-close control');
    for (const c of closers) assert.ok(/\bbtn\b/.test(c) && /\bbtn-(secondary|tertiary)\b/.test(c) && !/btn-danger|btn-primary|pending-|session-delete/.test(c), 'unexpected closer in ' + id + ': ' + c);
  }
  // nothing else in the page is marked as a closer
  assert.equal((html.match(/data-modal-close/g) || []).length, modals.reduce((n, m) => n + (m[2].match(/data-modal-close/g) || []).length, 0));
});

test('Escape handling clicks only [data-modal-close] and refuses destructive controls', () => {
  const src = read('js/modules/modals.js');
  const handler = /if\(e\.key === 'Escape'\)\{([\s\S]*?)\} else if\(e\.key === 'Tab'\)/.exec(src)[1];
  assert.ok(handler.includes("querySelector('[data-modal-close]')"));
  assert.ok(!/btn-cancel|info-close/.test(stripComments(handler)));
  assert.ok(/DESTRUCTIVE/.test(handler));
  const destructive = /const DESTRUCTIVE = '([^']+)'/.exec(src)[1];
  for (const cls of ['.btn-danger', '.pending-reject', '.pending-dismiss', '.pending-approve', '.session-delete']) assert.ok(destructive.includes(cls), cls);
});

test('destructive buttons (Reject / Dismiss / Delete) carry .btn-danger and are never a close/cancel control', () => {
  for (const f of ['js/modules/moderation-html.js', 'js/modules/logbook.js']) {
    const src = stripComments(read(f));
    for (const m of src.matchAll(/<button[^>]*class="([^"]*)"[^>]*>/g)) {
      if (/pending-reject|pending-dismiss|session-delete/.test(m[1])) assert.ok(/btn-danger/.test(m[1]) && !/btn-cancel|btn-primary/.test(m[1]), f + ': ' + m[1]);
    }
  }
  assert.ok(/\.btn-danger\s*\{/.test(read('css/components.css')), '.btn-danger has no CSS rule');
  assert.equal(/btn-cancel|btn-submit|add-btn|mark-btn/.test(read('index.html') + read('css/components.css') + read('css/style.css')), false, 'retired button classes are back');
});

// Every ${...} inside these HTML-building templates must be escapeHtml(...) or one of the reviewed-safe expressions below.
const SAFE_EXPR = [
  /^escapeHtml\(/,
  /^th\('[a-zA-Z0-9_.]+'(, \{[^}]*\})?\)$/,                                  // i18n.th(): the translation, HTML-escaped (params too)
  /^intro(Before|After)$/,                                                    // list-html introHtml: the two halves of th('explore.intro')
  /^languageOptionsHtml\(\)$/,                                               // i18n.js: endonyms from the fixed LOCALES table, escaped
  /^(climbed|bookmarked|c\.sent|active)\s*\?\s*'[^']*'\s*:\s*''$/,            // boolean -> fixed class / attribute strings
  /^c\.climb_type===['"][\w-]+['"]\?'selected':''$/,                          // <option selected> for a fixed value
  /^(g|s)\.(community|edited)\s*\?\s*'[^']*'\s*:\s*''$/,
  /^region !== country \? ' · ' \+ escapeHtml\(country\) : ''$/,
  /^typeSwatch\(g\.types\)$/,                                                   // colours come from a fixed map; unknown types become #999
  /^(climbed|bookmarked)$/,                                                     // booleans
  /^Number\(c\.attempts\)\|\|1$/,
  /^i$/,                                                                        // loop index
  /^c\.attempts>1\?` ×\$\{escapeHtml\(c\.attempts\)\}`:''$/,
  /^chips \? .*$/, /^s\.notes \? .*$/,                                          // conditional blocks whose contents are checked below
  /^g\.(address|notes)\?`<div class="(popup-address|popup-notes|pending-notes)">\$\{escapeHtml\(g\.(address|notes)\)\}<\/div>`:''$/,
  /^pe\.(address|notes)\?`<div class="pending-notes">\$\{escapeHtml\(pe\.(address|notes)\)\}<\/div>`:''$/,
  /^photo\?`<img class="popup-photo" src="\$\{escapeHtml\(photo\)\}" alt="\$\{escapeHtml\(g\.name\)\}">`:''$/,
  /^photoLine\((g|pe)\.photo\)$/,
  /^url$/ ,                                                                     // (unused placeholder for the safeUrl result: always passed through escapeHtml at the use site)
  /^photo$/,
  /^spotLabel\(/, /^cards\./,
  /^id$/,                                                                       // popup-html.js: const id = escapeHtml(g.id)
  /^CSS\.escape\(/,
  /^icon\('[a-z-]+'(, \{size:'(sm|md|lg)'\})?\)$/,                             // sprite icon with a literal name (icons.js rejects unknown names)
  /^icon\(m\.icon, \{size:'sm'\}\)$/,                                           // logbook moodHtml: m comes from the fixed MOODS table
  /^moodHtml\(s\.mood\)$/,                                                       // builds from MOODS only; unknown moods render nothing
  // list-html.js (Explore builders): helpers that escape internally or emit fixed class names / literal icon names
  /^(provenanceHtml\(g\)|typeDotsHtml\(g\.types\)|typeTagsHtml\(g\.types\)|saveButton\(g, ctx\.saved, '[a-z-]+'\))$/,
  /^(tag|h\.state)$/,                                                           // hoursHtml: tag is a literal 'span'|'p' from the callers; h.state is checked to be 'open'|'closed' by hoursOf
  /^hoursHtml\(g, ctx, '(span|p)', '[a-z-]+'\)$/,                                // escapes its text internally; unknown hours render ''
  /^hoursOf\(ctx\) \? ', ' \+ escapeHtml\(hoursOf\(ctx\)\.text\) : ''$/,       // row aria-label suffix
  /^TYPE_CLASS\[t\]$/,                                                          // fixed map, filtered to known types first (knownTypes)
  /^(extraClass|which|count|optionsHtml)$/,                                      // literal class from callers / 'place'|'text' / escaped count span / searchGroupHtml(options already built)
  /^Number\(index\)$/,                                                          // search option index: a number, never data
  // pin-html.js: numbers, the fixed path, ring names from RING_ORDER, pinType() output and kind forced to 'dot'|'teardrop'
  /^(w|TEARDROP|shape\((w|outline)\)|r|type|kind|box|parts\.join\(''\))$/,
  /^html$/,                                                                      // search.js listbox(): wraps searchGroupHtml() output
  // page-html.js: numbers coerced with Number(); markup assembled earlier in the same builder from escaped parts;
  // helpers that escape internally (link, thumbHtml, pinSvg, pageCardHtml); cls is a literal class list from callers
  /^Number\([A-Za-z.]+\)$/,
  /^(cls|tiles|pin|history|actions|deer|points)$/, /^items\.join\(''\)$/,   // deer: companionArt(); points: meContributionsHtml's escaped line
  /^companionArt\('(calendar|map|medal|wave|highfive|rest|pin)', \d+\)$/,                       // brand.js companion poses: fixed files, no data
  /^emptyArt\('(offline|error)'(, \d+)?\)$/,                                    // brand.js empty-screen deer: fixed files, no data
  /^Number\((size|small)\.toFixed\(1\)\)$/,                                      // stamp-html cityStampSvg: font sizes
  /^art\.file$/,                                                               // stamp-html cityStampSvg: a file name from the fixed CITY_STAMPS table
  // stamp-html badgesHtml: badgeArt builds only fixed file names (brand.js BADGES); the cells escape their own text (tests/badges.test.js)
  /^badgeArt\(b\.kind, b\.earned\)$/, /^badgesHtml\(p\.badges\)$/, /^list\.map\(cell\)\.join\(''\)$/,
  /^link\(c\.href, c\.label\)$/, /^pinSvg\(\{ types \}\)$/, /^thumbHtml\(g, '(card|row)'\)$/,
  /^ctx\.nearby\.map\(n => page(?:Card|Row)Html\(n\.g, n\.ctx\)\)\.join\(''\)$/,
  // page-html.js region builders: the tile template escapes href/label/count; the rest compose reviewed builders
  /^items\.map\(t => `<li><a class="place-tile" href="\$\{escapeHtml\(t\.href\)\}" data-link>` \+ `<span class="place-tile-name">\$\{escapeHtml\(t\.label\)\}<\/span><span class="place-tile-count tnum">\$\{escapeHtml\(countLabel\(t\.count\)\)\}<\/span><\/a><\/li>`\)\.join\(''\)$/,
  /^items\.map\(i => page(Row|Card)Html\(i\.g, i\.ctx\)\)\.join\(''\)$/,
  // place pages: the price slot (escaped in passText), the facts line and the order note are built from escaped parts
  /^(passSlotHtml\(g, ctx\)|passText\(ctx\.pass\)|facts|orderNote)$/,
  /^(tileGridHtml\((g\.items|p\.tiles|s\.tiles)\)|gymCollectionHtml\(p\.gyms\)|breadcrumbHtml\(p\.crumbs \|\| \[\]\))$/,
  /^(dims|gyms)$/, /^mapThumbHtml\(\{ \.\.\.p\.map, wide: true, points: true \}\)$/,
  // calendar/log/me: assembled in the same builder from numbers, fixed names and escaped labels; p.sessions is
  // logbook.js sessionsHtml() (itself in this review), p.calendar is calendarHtml()
  /^(head|links)$/, /^rows\.join\(''\)$/, /^p\.(sessions|calendar)$/,
  /^key$/, /^tab\('(saved|climbed)', t\('me\.(saved|climbed)'\), p\.(saved|climbed)\.length\)$/, /^pending$/,   // tab() escapes its label;   // me page: tab keys are literals
  // Phase 4 provenance: m comes from the fixed MARKS table; the mark builder takes a state name and emits fixed markup
  /^m\[[01]\](\.toLowerCase\(\))?$/, /^provenanceMarkHtml\((ctx\.provenance|prov\.state)\)$/, /^subs$/,
  // moderation-html.js (/mod): label comes from the fixed FIELDS table, k is forced to a KIND_LABEL key by kindOf(),
  // show() is a FIELDS formatter (escapeHtml or photoText); rows/queue/panel are assembled from these same builders
  /^(label|k|KIND_LABEL\[k\]|d\.rows|queue|panel)$/, /^show\((current|proposed)\[key\]\)$/,
  /^items\.map\(\(it, i\) => modRowHtml\(it, ctxs\[i\]\)\)\.join\(''\)$/,
  // Phase 5: page-html's check-in button is built in the same function from literals and the escaped id; brand.js file
  // names come from its fixed MILESTONE map
  /^(checkin|file)$/,
  // stamp-html.js: textPath ids (sequence numbers), the tilt and size as numbers, parts assembled in the same builder
  /^(top|bottom|head|grid|filterNote|rows|where|marks)$/, /^Number\((stampTilt\(seed\)|size\.toFixed\(2\))\)$/,
  // add-html.js (/add): extra is a literal attribute string at every textField() call site; opts/other/submit/signIn are
  // assembled in the same builder from escaped values and literals; the helpers escape internally
  /^(extra|opts|other|submit|signIn)$/, /^(countrySelect\(d\)|typeChecks\(d\.types\))$/, /^d\.country === 'OTHER' \? '' : regionSelect\(d\)$/,
  /^textField\('[a-zA-Z]+', (?:'[A-Za-z ]+'|t\('[a-zA-Z0-9_.]+'\)), d\.[a-zA-Z]+(, ' maxlength="\d+"')?\)$/,   // the label is a literal or a translation (textField escapes it)
  // brand.js: the seal builder takes only literal options and escapes its label
  /^sealSvg\(\)$/, /^(arc|clip|head|CREST|pose|art)$/,
  // page-html.js page header art (sec. 13A): literal names only; pageArtHtml renders `name` only when it is in the PAGE_ART set
  /^pageArtHtml\('[a-z-]+'\)$/, /^name$/,
  // gym-picker.js (Log a session): text/none/groups are assembled in the same builder from escapeHtml()ed names, places,
  // labels and codes, Number()ed counts and literal icon names
  /^(text|none|groups)$/,
  // list-html.js / page-html.js local-script names: localNameHtml and localAddressHtml escape the value themselves and take
  // only literal class names; `lang` is read from the fixed LOCAL_LANG country table, never from the database
  /^localNameHtml\(g, '[a-z -]+'\)$/, /^localAddressHtml\(g\)$/, /^lang$/,
  /^primaryNameHtml\(g\)$/,                                                   // the leading name (escapes itself, list-html.js)
  // visit-html.js: addressActionsHtml escapes every database value itself (tests/visit-html.test.js)
  /^addressActionsHtml\(g\)$/,
];
// A conditional is safe when every branch that can be rendered is safe: a fixed string literal, a template whose own
// interpolations are all safe, or a nested conditional (checked recursively). The condition itself is never rendered.
function splitTernary(e) {
  let depth = 0, q = null, qPos = -1, nested = 0;
  for (let i = 0; i < e.length; i++) {
    const c = e[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if ('([{'.includes(c)) depth++; else if (')]}'.includes(c)) depth--;
    else if (depth === 0 && c === '?' && e[i + 1] !== '.' && e[i + 1] !== '?') { if (qPos < 0) qPos = i; else nested++; }
    else if (depth === 0 && c === ':' && qPos >= 0) { if (nested) nested--; else return [e.slice(qPos + 1, i).trim(), e.slice(i + 1).trim()]; }
  }
  return null;
}
function isSafe(e) {
  if (SAFE_EXPR.some((re) => re.test(e))) return true;
  if (/^'[^'\\]*'$/.test(e)) return true;                                          // fixed string literal
  if (/^`[^`]*`$/.test(e)) return interpolations(e.slice(1, -1)).every((x) => isSafe(x.replace(/\s+/g, ' ')));
  const t = splitTernary(e);
  return !!t && t.every(isSafe);
}
function interpolations(src) {
  const out = [];
  for (let i = 0; i < src.length; i++) {
    if (src[i] === '$' && src[i + 1] === '{') {
      let depth = 1, j = i + 2;
      while (j < src.length && depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
      out.push(src.slice(i + 2, j - 1).trim());
      i = j - 1;
    }
  }
  return out;
}
test('HTML-building templates only interpolate escaped or reviewed-safe expressions', () => {
  const files = ['js/modules/list-html.js', 'js/modules/pin-html.js', 'js/modules/moderation-html.js', 'js/modules/logbook.js', 'js/modules/auth-ui.js',
    'js/modules/search.js', 'js/modules/list.js', 'js/modules/explore.js', 'js/modules/filters.js', 'js/modules/map.js',
    'js/modules/page-html.js', 'js/modules/gym-page.js', 'js/modules/router.js', 'js/modules/slug.js', 'js/modules/region-page.js', 'js/modules/mini-map.js',
    'js/modules/provenance.js', 'js/modules/community.js', 'js/modules/me-page.js', 'js/modules/log-page.js', 'js/modules/mod-page.js',
    'js/modules/add-html.js', 'js/modules/add-page.js', 'js/modules/brand.js',
    'js/modules/stamp-html.js', 'js/modules/passport.js', 'js/modules/checkin.js', 'js/modules/passport-page.js', 'js/modules/milestone-sheet.js', 'js/modules/share-card.js',
    'js/modules/gym-picker.js'];
  const unsafe = [];
  for (const f of files) {
    // lines that assign to .textContent are not markup (the browser treats the value as text)
    const src = stripComments(read(f)).split('\n').filter((l) => !/\.textContent\s*=/.test(l)).join('\n');
    // only look at template literals that contain markup
    for (const tpl of src.matchAll(/`([^`\\]|\\.|`[^`]*`)*`/g)) {
      const t = tpl[0];
      if (!/<[a-z]/i.test(t) && !/class=/.test(t)) continue;
      for (const expr of interpolations(t)) {
        const e = expr.replace(/\s+/g, ' ');
        if (!isSafe(e)) unsafe.push(f + ': ${' + e.slice(0, 110) + '}');
      }
    }
  }
  assert.deepEqual([...new Set(unsafe)], [], 'unreviewed interpolation(s) in HTML templates:\n  ' + [...new Set(unsafe)].join('\n  '));
});

test('photo URLs are validated at every render site and at both submit handlers', () => {
  assert.ok((read('js/modules/list-html.js').match(/safeUrl\(g\.photo\)/g) || []).length === 2, 'thumbHtml and peekHtml validate the photo');
  assert.ok(/const photo = safeUrl\(g\.photo\)/.test(read('js/modules/page-html.js')), 'the gym page hero validates the photo');
  assert.ok(/safeUrl\(photo\)/.test(read('js/modules/moderation-html.js')));
  const modals = read('js/modules/modals.js');
  assert.ok(/ePhotoRaw && !safeUrl\(ePhotoRaw\)/.test(modals), 'the edit form validates the photo');
  const add = read('js/modules/add-page.js');
  assert.ok(/photo && !safeUrl\(photo\)/.test(add) && /photo: photo \? safeUrl\(photo\) : null/.test(add), 'the /add submit validates the photo');
  // no other place renders a photo into markup
  for (const f of moduleFiles) {
    // moderation.js only copies pe.photo into the approved-edit UPDATE payload (data, never rendered as markup)
    // filters.js only tests safeUrl(g.photo) for the "Has photos" filter (a boolean, never markup)
    // add-page.js only validates draft.photo and inserts safeUrl(photo) (checked above); add-html.js shows it as an escaped input value
    if (/list-html|page-html|moderation-html|modals\.js|html-safe|moderation\.js|filters\.js|add-page|add-html/.test(f)) continue;
    assert.ok(!/\.photo\b/.test(stripComments(read(f))) || /\.value\s*=/.test(read(f)), 'unreviewed photo use in ' + f);
  }
});

// The product is Bouldeer (owner decision). The Privacy and Terms pages name it as such; "Climb Atlas" survives only as
// "Bouldeer (formerly Climb Atlas)" for continuity with the earlier terms. The contact mailbox and the climbatlas.org
// domain are addresses, not branding, and are allowed.
const LEGAL_PAGES = ['privacy.html', 'terms.html'];
const OLD_CONTACT = 'climbatlas0104' + '@gmail.com';
test('legal pages use the Bouldeer name (Climb Atlas only as "formerly")', () => {
  for (const f of LEGAL_PAGES) {
    const text = read(f).replace(/Bouldeer \(formerly Climb Atlas\)/g, '');
    assert.ok(!/climb\s*atlas/i.test(text), f + ': old product name in the legal copy: ' + (text.match(/.{0,60}climb\s*atlas.{0,20}/i) || [''])[0]);
    assert.ok((read(f).match(/\bBouldeer\b/g) || []).length >= 4, f + ' names Bouldeer throughout');
  }
  assert.match(read('terms.html'), /<p>Bouldeer \(formerly Climb Atlas\) is a free, informational map of climbing gyms for climbers who travel/);
  for (const f of ['about.html', '404.html']) assert.ok(!/climb\s*atlas/i.test(read(f)), f + ' names Climb Atlas');
});

test('legal pages are real pages: dated, no "draft / not legal advice" banner, no dialogs left in index.html', () => {
  for (const f of LEGAL_PAGES) {
    const html = read(f);
    assert.match(html, /<html lang="en">/, f);
    assert.match(html, f === 'privacy.html' ? /Last updated: 27 December 2026/ : /Last updated: 26 November 2026/, f + ' carries the current date');
    assert.ok(!/starting draft|not legal advice|legal-note/i.test(html), f + ' still presents itself as a draft');
    assert.match(html, /<h1[^>]*>(Privacy Policy|Terms of Service)<\/h1>/, f);
  }
  assert.match(read('terms.html'), /governed by the laws of New South Wales, Australia/);
  const idx = read('index.html');
  assert.ok(!/privacyModalBackdrop|termsModalBackdrop|id="openPrivacy"|id="openTerms"/.test(idx), 'the Privacy/Terms dialogs are gone from index.html');
  assert.match(idx, /<a class="link link-quiet" href="\/privacy" data-page-link="privacy" data-i18n="me\.privacy">Privacy<\/a>/);   // English in the markup; data-i18n translates the text, data-page-link the URL
  assert.match(idx, /<a class="link link-quiet" href="\/terms" data-page-link="terms" data-i18n="me\.terms">Terms<\/a>/);
  for (const f of moduleFiles) assert.ok(!/openPrivacy|openTerms|privacyModalBackdrop|termsModalBackdrop|initInfoModals/.test(read(f)), f + ' still wires the old dialogs');
});

test('privacy policy names every service the app contacts and what the app stores in the browser', () => {
  const html = read('privacy.html');
  for (const s of ['Supabase', 'Vercel', 'Google', 'CARTO', 'OpenStreetMap']) assert.ok(html.includes(s), 'privacy.html does not mention ' + s);
  assert.match(html, /hello@bouldeer\.com/);
  assert.match(html, /30 days/);
  // The storage keys the app really uses, so the "Stored in your browser" list cannot drift from the code.
  const code = moduleFiles.map(read).join('\n');
  for (const k of ['bouldeer_add_draft', 'bouldeer_list_view', 'bouldeer_last_camera', 'bouldeer_recent_searches', 'bouldeer_lang', 'bouldeer_map_style']) assert.ok(code.includes(k), k + ' is no longer used: update the policy');
  assert.ok(!/document\.cookie/.test(code), 'the app now sets cookies: update the policy');
  assert.ok(!/gtag|googletagmanager|plausible|posthog|mixpanel|hotjar|sentry/i.test(code + read('index.html')), 'analytics added: update the policy');
});

test('contact address is hello@bouldeer.com; the owner\'s personal address is in no public page, script or test', () => {
  const files = ['index.html', 'about.html', 'privacy.html', 'terms.html', '404.html', 'supabase/geocode.html', 'manifest.json', 'sw.js', 'js/main.js', 'js/auth.js', ...moduleFiles];
  for (const f of files) assert.ok(!read(f).includes(OLD_CONTACT), f + ' shows the old contact address');
  for (const f of ['about.html', 'privacy.html', 'terms.html', '404.html']) assert.match(read(f), /href="mailto:hello@bouldeer\.com"/, f);
});

test('static pages: About links Privacy and Terms and returns to "/"; 404 links the map, Regions and About with root-absolute assets', () => {
  const about = read('about.html');
  assert.match(about, /href="\/privacy"/); assert.match(about, /href="\/terms"/);
  assert.ok(!/href="index\.html"/.test(about), 'About links back to /index.html');
  assert.ok(!/40\+ countries|region and type filters|region filter/i.test(about), 'stale About claims');
  const nf = read('404.html');
  for (const href of ['/', '/in', '/about.html']) assert.ok(nf.includes('href="' + href + '"'), '404 lacks a link to ' + href);
  assert.match(nf, /<meta name="robots" content="noindex">/);
  // A 404 can be served for /any/deep/path, so none of its (or the legal pages') assets may be relative.
  for (const f of ['404.html', 'privacy.html', 'terms.html']) {
    const html = read(f);
    for (const m of html.matchAll(/\b(?:href|src)="([^"#][^"]*)"/g)) assert.ok(/^(\/|https?:|mailto:)/.test(m[1]), f + ' has a relative URL: ' + m[1]);
    for (const m of html.matchAll(/<use href="([^"]+)"/g)) assert.ok(m[1].startsWith('/assets/icons.svg#'), f + ' sprite: ' + m[1]);
  }
});

test('footer and /me legal links are at least 44px tall on phones', () => {
  const explore = read('css/explore.css'), page = read('css/page.css');
  assert.match(explore, /@media \(max-width:1023px\),\(pointer:coarse\)\{\.footer-links a\{min-height:var\(--size-touch-min\);\}\}/);
  assert.match(page, /\.me-links a\{display:inline-flex;align-items:center;min-height:var\(--size-touch-min\);\}/);
  assert.match(read('css/style.css'), /\.static-footer a\{[^}]*min-height:var\(--size-touch-min\)/);
});

test('base.css: [hidden] always wins over a component\'s own display (the "Has photos" chip stayed visible without it)', () => {
  assert.match(read('css/base.css'), /^\[hidden\]\{display:none !important;\}$/m);
  // the per-component copies are redundant now; a new one would only blur this rule's job
  for (const f of ['css/explore.css', 'css/page.css', 'css/passport.css']) {
    assert.ok(!/\[hidden\]\{display:none;?\}/.test(read(f)), f + ' repeats the global [hidden] rule');
  }
});

test('Open now: chip between Climbed and All filters (hidden until the 10% rule shows it), sheet checkbox under "Hours", no sign-in gate, minute clock stopped on leave', () => {
  const html = read('index.html');
  const chips = [...html.matchAll(/<button type="button" class="chip[^"]*"[^>]*>(?:<[^>]*>)*([^<]+)<\/button>/g)].map((m) => m[1].trim());
  const iClimbed = chips.indexOf('Climbed'), iOpen = chips.indexOf('Open now'), iAll = chips.indexOf('All filters');
  assert.ok(iClimbed >= 0 && iOpen === iClimbed + 1 || (iOpen > iClimbed && iOpen < iAll), 'Open now follows Climbed and precedes All filters: ' + chips.join(' | '));
  assert.match(html, /<button type="button" class="chip" data-filter-flag="open" aria-pressed="false" data-i18n="filters\.open" hidden>Open now<\/button>/);
  assert.match(html, /<fieldset class="filter-section" id="filterSheetHours" hidden>\s*<legend class="section-label" data-i18n="filters\.hours">Hours<\/legend>\s*<label class="check-row"><input type="checkbox" data-sheet-flag="open"><span data-i18n="filters\.open">Open now<\/span><\/label>/);
  const f = read('js/modules/filters.js');
  assert.match(f, /if\(f\.open && status\(g\)\.state !== 'open'\) return false;/, 'only open gyms match; unknown never does');
  assert.match(f, /NEEDS_SIGN_IN = new Set\(\['saved', 'climbed'\]\)/, 'Open now (like Has photos) is not behind sign-in');
  assert.match(f, /OPEN_FILTER_MIN = 0\.10/);
  assert.match(f, /const hide = !appState\.showOpenNow && hoursAreaShare\(\) < OPEN_FILTER_MIN;/, 'hidden under 10%, always shown while on');
  const ex = read('js/modules/explore.js');
  assert.equal((ex.match(/setInterval\(/g) || []).length, 1, 'one interval');
  assert.match(ex, /registerView\('explore', \{ leave: stopHoursClock,/);
  assert.match(ex, /function stopHoursClock\(\)\{ clearInterval\(hoursTimer\);/);
  assert.match(ex, /function refreshList\(\)\{[\s\S]*?updateHoursChip\(\);/, 'the chip rule is re-checked whenever the view changes');
  assert.ok(!/document|window|localStorage/.test(stripComments(read('js/modules/hours.js'))), 'hours.js has no DOM');
});

test('text-success token exists in both themes and is used for the Open fragment (no raw colour in components)', () => {
  const t = read('css/tokens.css');
  assert.equal((t.match(/--color-text-success:var\(--palette-forest-[0-9]\)/g) || []).length, 2, 'paper and rock');
  assert.match(read('css/explore.css'), /\.hours-state--open\{color:var\(--color-text-success\);\}/);
  assert.match(read('css/explore.css'), /\.hours-state--closed\{color:var\(--color-text-secondary\);\}/);
});

test('desktop chip row wraps in the list pane instead of hiding chips off-screen; the map slot (phones) keeps one swipeable row', () => {
  const css = read('css/explore.css');
  assert.match(css, /\.filter-slot \.chip-scroll\{flex-wrap:wrap;overflow-x:visible;/, 'list-pane chip row wraps');
  assert.match(css, /\.chip-scroll\{display:flex;[^}]*overflow-x:auto;/, 'the base row still scrolls (phones, over the map)');
  assert.match(read('index.html'), /class="filter-slot" id="listFilterSlot"/, 'the list-pane slot carries .filter-slot');
  assert.match(read('index.html'), /class="map-filter-slot" id="mapFilterSlot"/, 'the map slot does not match .filter-slot');
});

test('Delete your account page: built in 9 languages, served clean, precached, linked from Privacy and Terms', () => {
  const vercel = JSON.parse(read('vercel.json'));
  assert.ok(vercel.rewrites.some(r => r.source === '/delete-account' && r.destination === '/delete-account.html'));
  assert.ok(vercel.rewrites.some(r => /:page\([^)]*delete-account[^)]*\)/.test(r.source)), 'translated pages are rewritten too');
  assert.ok(read('sw.js').includes("'delete-account.html'"), 'precached');
  const unresolved = /\{(about|privacy|terms|delete)\}/;
  for (const [dir, lang] of [['', 'en'], ['zh-cn/', 'zh-Hans-CN'], ['zh-tw/', 'zh-Hant-TW'], ['ja/', 'ja'], ['ko/', 'ko'], ['de/', 'de'], ['fr/', 'fr'], ['es/', 'es'], ['pt-br/', 'pt-BR']]) {
    const del = read(dir + 'delete-account.html');
    assert.match(del, new RegExp(`<html lang="${lang}">`));
    assert.equal((del.match(/<link rel="alternate" hreflang=/g) || []).length, 10, dir + ' hreflang set');
    assert.ok(!unresolved.test(del), dir + ' has an unresolved placeholder');
    for (const f of ['privacy.html', 'terms.html']) {
      const html = read(dir + f);
      assert.ok(html.includes(`href="/${dir}delete-account"`), dir + f + ' links the delete page');
      assert.ok(!unresolved.test(html), dir + f + ' has an unresolved placeholder');
    }
  }
});

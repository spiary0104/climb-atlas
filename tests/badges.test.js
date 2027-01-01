// The passport's badges, earned or still to earn (DESIGN.md sec. 11.3, 12.2 tier 3c; 2027-01-01).   node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
globalThis.window = globalThis.window || {};
globalThis.window.matchMedia = globalThis.window.matchMedia || (() => ({ matches: false }));
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const P = import('../js/modules/passport.js');
const KINDS = ['first', 'abroad', 'country', 'gyms-bronze', 'gyms-silver', 'gyms-gold', 'grade', 'contribution'];

// n gyms, one check-in each; countries[i] is the i-th gym's country (the last one repeats)
function trip(n, countries = ['AU']) {
  const byId = new Map(Array.from({ length: n }, (_, i) => ['g' + i, { id: 'g' + i, name: 'G' + i, country: countries[Math.min(i, countries.length - 1)], state: 'S', suburb: 'C' + i }]));
  return [[...byId.keys()].map((id, i) => ({ id: 'c' + i, spot_id: id, checked_at: new Date(Date.UTC(2026, 0, 1 + i)).toISOString() })), byId];
}
const earned = list => list.filter(b => b.earned).map(b => b.kind);
const climb = (grade, sent = true, grade_system = 'v-scale') => ({ grade, sent, grade_system });
const day = (d, ...climbs) => ({ created_at: `2026-03-0${d}T10:00:00Z`, session_date: '2026-01-01', session_climbs: climbs });

test('badges: nothing earned at first, then each at its threshold, with the progress shown', async () => {
  const { badges } = await P;
  const none = badges([], new Map(), { sessions: [], contributions: 0 });
  assert.deepEqual(none.map(b => b.kind), KINDS); assert.deepEqual(earned(none), []);
  const at = (n, c) => badges(...trip(n, c), { sessions: [], contributions: 0 });
  assert.deepEqual(earned(at(1)), ['first']);
  assert.deepEqual(earned(at(4)), ['first']); assert.deepEqual(earned(at(5)), ['first', 'gyms-bronze']);
  assert.ok(!earned(at(24)).includes('gyms-silver') && earned(at(25)).includes('gyms-silver') && !earned(at(49)).includes('gyms-gold') && earned(at(50)).includes('gyms-gold'));
  assert.deepEqual(earned(at(2, ['AU', 'JP'])), ['first', 'abroad']); assert.deepEqual(earned(at(3, ['AU', 'JP', 'DE'])), ['first', 'abroad', 'country']);
  const b = Object.fromEntries(at(60).map(x => [x.kind, x]));
  assert.deepEqual([b['gyms-gold'].done, b['gyms-gold'].total], [50, 50], 'never "60 of 50"');
});

test('badges: a repeat visit or a deleted gym counts for nothing', async () => {
  const { badges } = await P;
  const [list, byId] = trip(1);
  const again = [...list, { ...list[0], id: 'x', checked_at: '2026-05-01T00:00:00Z' }, { id: 'y', spot_id: 'gone', checked_at: '2026-05-02T00:00:00Z' }];
  assert.equal(badges(again, byId).find(b => b.kind === 'gyms-bronze').done, 1);
  assert.deepEqual(earned(badges([{ id: 'y', spot_id: 'gone', checked_at: '2026-05-02T00:00:00Z' }], byId)), []);
});

test('badges: every badge the milestone sheet has shown is earned in the passport, whatever the home country', async () => {
  const { badges, milestonesFor } = await P;
  for (const home of ['', 'AU', 'JP', 'US']) for (const c of [['AU'], ['AU', 'JP'], ['JP', 'DE'], ['JP', 'AU', 'DE'], ['AU', 'AU', 'JP', 'DE', 'FR']]) for (const n of [1, 2, 3, 5, 26]) {
    const [all, byId] = trip(n, c);
    const shown = new Set(all.flatMap((x, i) => milestonesFor(all.slice(0, i + 1), x, byId, { home }).map(m => m.pose)));
    const have = earned(badges(all, byId));
    for (const pose of shown) assert.ok(have.includes(pose), `${pose} shown but not earned: home ${home || 'unknown'}, ${c}, ${n} gyms`);
  }
});

test('badges: new top grade follows the log in the order it was written, one grade system at a time, sends only', async () => {
  const { badges } = await P;
  const grade = sessions => badges([], new Map(), { sessions }).find(b => b.kind === 'grade').earned;
  assert.equal(grade([day(1, climb('V5'))]), false, 'the first logged grade is the baseline');
  assert.equal(grade([day(1, climb('V3')), day(2, climb('V4'))]), true);
  assert.equal(grade([day(2, climb('V4')), day(1, climb('V3'))]), true, 'the list arrives newest first');
  assert.equal(grade([day(1, climb('V4')), day(2, climb('V3'), climb('V4'))]), false);
  assert.equal(grade([day(1, climb('V3')), day(2, climb('V6', false))]), false, 'an attempt is not a send');
  assert.equal(grade([day(1, climb('V3')), day(2, climb('5.12a', true, 'yds'))]), false);
  assert.equal(grade([day(1, climb('V4')), day(2, climb('V2')), day(3, climb('V3'))]), false, 'only better than the best counts');
  assert.equal(grade([day(1, climb('hard')), { created_at: null, session_date: '2026-04-01' }]), false);
});

test('badges: what could not be read is left out, never shown as not earned', async () => {
  const { badges } = await P;
  assert.deepEqual(badges([], new Map()).map(b => b.kind), KINDS.slice(0, 6));
  assert.equal(badges([], new Map(), { contributions: 2 }).at(-1).earned, true);
  const src = read('js/modules/passport-page.js');
  assert.match(src, /sessions: appState\.sessionsReady \? appState\.sessions : null/);
  assert.match(read('js/modules/logbook.js'), /appState\.sessionsReady = false;[\s\S]*if\(error\) throw error;[\s\S]*appState\.sessionsReady = true;\r?\n  \}catch/);
  assert.match(read('js/main.js'), /appState\.sessionsReady = false;/, 'another account never sees the last one\'s log');
});

test('badges: markup: outline until earned, state in words, no buttons, text escaped; also on an empty passport, never signed out', async () => {
  const { badges } = await P;
  const { passportPageHtml } = await import('../js/modules/stamp-html.js');
  const page = o => passportPageHtml({ signedIn: true, stats: '', stamps: [{ key: 'k', city: 'C', gyms: 1, first: '2026-01-01', last: '2026-01-01', seed: 'k' }], rows: [], filter: '', ...o });
  const out = page({ badges: badges(...trip(3), { sessions: [], contributions: 1 }) });
  const section = /<section[^>]*badgesTitle[\s\S]*?<\/section>/.exec(out)[0];
  assert.equal((section.match(/<li /g) || []).length, 8); assert.ok(!/<button|<a /.test(section));
  assert.match(section, /badge-first-check-in\.svg" alt=""/); assert.match(section, /badge-first-contribution\.svg/);
  for (const f of ['first-abroad', 'new-country', 'gyms-bronze', 'gyms-silver', 'gyms-gold', 'new-top-grade']) assert.ok(section.includes(`badge-locked-${f}.svg`), f);
  assert.match(section, />2 of 8 earned</); assert.match(section, />3 of 5</); assert.match(section, />1 of 3</); assert.equal((section.match(/Earned/g) || []).length, 2);
  assert.ok(out.indexOf('stampsTitle') < out.indexOf('badgesTitle') && out.indexOf('badgesTitle') < out.indexOf('recentTitle'));
  const bad = page({ badges: [{ kind: 'toString', earned: false, name: '<img src=x>', how: '"><script>' }] });
  assert.ok(!/<script|<img src=x|undefined/.test(bad));
  const empty = passportPageHtml({ signedIn: true, stats: '', stamps: [], rows: [], badges: badges([], new Map()) });
  assert.match(empty, /badgesTitle/); assert.equal((empty.match(/class="mascot /g) || []).length, 1, 'the traveller stays the one character');
  assert.ok(!/badge-art/.test(passportPageHtml({ signedIn: false })));
  assert.ok(!/badgesTitle/.test(page({})));
});

test('badges: both versions of all eight exist, small plain vectors in the same shape', async () => {
  const { badgeArt } = await import('../js/modules/brand.js');
  for (const k of KINDS) {
    for (const on of [true, false]) {
      const f = /src="(assets\/mascot\/badge-[a-z-]+\.svg)"/.exec(badgeArt(k, on))[1];
      assert.equal(/badge-locked-/.test(f), !on);
      const svg = read(f);
      assert.ok(!/<script|href=|<image|<foreignObject/i.test(svg) && svg.length < 120000, f);
      if (!on) { assert.ok(svg.length < 60000, f); assert.deepEqual([...new Set(svg.match(/#[0-9A-F]{6}/gi))].filter(c => !['#C9A26A', '#FAE9C7', '#FFFDF8'].includes(c)), [], f + ': one line colour on cream'); }
    }
  }
  assert.equal(badgeArt('constructor', true), '');
});

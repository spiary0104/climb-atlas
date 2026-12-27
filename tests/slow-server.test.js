// A server that hangs (never answers, never fails) must not leave the app without gyms.   node --test "tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const saved = [{ id: 'g-1', name: 'Saved' }], live = [{ id: 'g-1', name: 'Live' }, { id: 'g-2', name: 'New' }];
const deferred = () => { const d = {}; d.promise = new Promise((res, rej) => { d.resolve = res; d.reject = rej; }); return d; };
const tick = () => new Promise(r => setTimeout(r, 5));
const quiet = async fn => { const e = console.error; console.error = () => {}; try { await fn(); } finally { console.error = e; } };

let current;                                       // what the fake server does with the next page read
const query = { select: () => query, eq: () => query, order: () => query, range: from => (from === 0 ? current.promise : Promise.resolve({ data: [], error: null })) };
let fetches = 0, fileFails = true;
globalThis.window = { sb: { from: () => query } };
globalThis.fetch = async () => { fetches++; if (fileFails) throw new Error('offline'); return { ok: true, json: async () => saved }; };
const load = async () => ({ ...(await import('../js/modules/data-load.js')), ...(await import('../js/modules/state.js')) });

// First, while the offline list has not been read into memory yet.
test('no offline list either: the live read is still used when it answers', () => quiet(async () => {
  const { loadSpots, appState } = await load();
  current = deferred();
  const done = loadSpots({ wait: 5 });
  await tick(); await tick();
  current.resolve({ data: live, error: null });
  await done;
  assert.equal(appState.usingFallback, false); assert.equal(appState.spots.length, 2);
  fileFails = false;
}));

test('a quick answer never touches the offline list', async () => {
  const { loadSpots, appState } = await load();
  current = deferred(); fetches = 0;
  current.resolve({ data: live, error: null });
  await loadSpots({ wait: 1000 });
  assert.equal(appState.usingFallback, false); assert.equal(fetches, 0);
  assert.deepEqual(appState.spots.map(g => g.name), ['Live', 'New']);
});

test('a hanging server: the offline list shows, then a late answer replaces it once', async () => {
  const { loadSpots, appState } = await load();
  current = deferred(); let late = 0;
  await loadSpots({ wait: 5, onLate: () => late++ });
  assert.equal(appState.usingFallback, true); assert.deepEqual(appState.spots.map(g => g.name), ['Saved']); assert.equal(late, 0);
  current.resolve({ data: live, error: null }); await tick();
  assert.equal(appState.usingFallback, false); assert.equal(appState.spots.length, 2); assert.equal(late, 1);
});

test('a hang that ends in an error keeps the offline list; a plain error uses it at once', () => quiet(async () => {
  const { loadSpots, appState } = await load();
  current = deferred(); let late = 0;
  await loadSpots({ wait: 5, onLate: () => late++ });
  current.resolve({ data: null, error: new Error('gone') }); await tick();
  assert.equal(appState.usingFallback, true); assert.equal(late, 0);
  current = deferred(); current.resolve({ data: null, error: new Error('500') });
  const t0 = Date.now(); await loadSpots({ wait: 5000 });
  assert.equal(appState.usingFallback, true); assert.ok(Date.now() - t0 < 1000, 'no waiting after an error');
}));

test('a late answer to an older load never overwrites a newer one', async () => {
  const { loadSpots, appState } = await load();
  const old = deferred(); current = old; let late = 0;
  await loadSpots({ wait: 5, onLate: () => late++ });
  current = deferred(); current.resolve({ data: live, error: null });
  await loadSpots({ wait: 1000 });
  old.resolve({ data: [{ id: 'g-0', name: 'Stale' }], error: null }); await tick();
  assert.equal(late, 0); assert.deepEqual(appState.spots.map(g => g.name), ['Live', 'New']);
});

test('boot: sign-in has a time limit, and the banner shows before the reads that would hang too', () => {
  const main = fs.readFileSync(path.join(__dirname, '..', 'js', 'main.js'), 'utf8');
  assert.match(main, /Promise\.race\(\[window\.auth\.init\(\), new Promise\(resolve => setTimeout\(resolve, 3000\)\)\]\)/);
  const boot = main.slice(main.indexOf('applyLanding();'));
  assert.ok(boot.indexOf('syncOfflineBanner();') > 0 && boot.indexOf('syncOfflineBanner();') < boot.indexOf('loadContributorCounts()'));
});

// A gym page asks for the whole row until it has it, so handing back the replaced object made it re-render forever.
test('details load into the current gym object after the list is replaced', async () => {
  const { loadFullSpot } = await load();
  const row = { id: 'g-9', day_pass: '$20' };
  let reads = 0;
  const one = { select: () => one, eq: () => one, maybeSingle: async () => { reads++; return { data: row, error: null }; } };
  const from = window.sb.from; window.sb.from = () => one;
  try {
    const before = { id: 'g-9' }, after = { id: 'g-9' };
    await Promise.all([loadFullSpot(before), loadFullSpot(before)]);
    assert.equal(reads, 1, 'one read per gym object');
    const got = await loadFullSpot(after);
    assert.equal(got, after); assert.equal(after._full, true); assert.equal(after.day_pass, '$20');
  } finally { window.sb.from = from; }
});

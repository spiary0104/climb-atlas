// Verified alternative gym names (migration 20261114000100): the fill rules, and the list filter.   node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
globalThis.window = globalThis.window || {};
globalThis.window.matchMedia = globalThis.window.matchMedia || (() => ({ matches: false }));
const V = require('../scripts/lib/gym-import/validate');
const U = require('../scripts/lib/gym-import/updater');
const S = require('../scripts/lib/gym-import/index-store');
const { prodRow } = require('./helpers/local-stack');
const ROOT = path.join(__dirname, '..');

const codes = async (aliases, over = {}) => (await V.validateUpdateRecord({ intent: 'update', id: 'seed-100', expect_h: '0123456789abcdef', reason: 'names on the official site (test)', source: 'https://www.example.com/', set: { aliases }, ...over })).errors.map(e => e.code);

test('alias fills: 1-10 distinct trimmed names with the gym\'s own page as the source', async () => {
  assert.deepEqual(await codes(['ACG', 'Атмосфера', '岩石宫殿']), []);
  assert.deepEqual(await codes(['x'.repeat(120)]), []);
  for (const bad of [[], 'ACG', null, Array.from({ length: 11 }, (_, i) => 'n' + i), [''], [' a'], ['a '], ['a\nb'], [5], [null], ['x'.repeat(121)], ['ACG', 'acg']]) assert.ok((await codes(bad)).includes('bad-aliases'), JSON.stringify(bad));
  for (const source of ['their website', 'https://www.google.com/maps/place/x', 'https://www.tripadvisor.com/x']) assert.ok((await codes(['ACG'], { source })).includes('bad-source'), source);
  assert.ok((await codes(['ACG'], { set: { aliases: ['ACG'], name: 'New' } })).includes('mixed-families'));
  const sql = fs.readFileSync(path.join(ROOT, 'supabase/migrations', V.MIGRATION_ALIASES + '_gym_aliases.sql'), 'utf8');
  assert.equal(Number(/<= (\d+)/.exec(sql)[1]), V.MAX_ALIASES); assert.equal(Number(/between 1 and (\d+)/.exec(sql)[1]), V.INFO_LIMITS.alias);
  assert.equal(V.COLUMN_MIGRATION.aliases, V.MIGRATION_ALIASES); assert.equal(V.COLUMN_MIGRATION.name_local, V.MIGRATION_LOCAL);
});

test('alias fills never overwrite: empty = before, equal = after, other names = changed; the content hash does not move', () => {
  const row = { ...prodRow({ id: 'seed-100', name: 'Auckland Climbing Gym' }), status: 'approved', aliases: [] };
  const h = S.toEntry(row).h, rec = { id: row.id, expect_h: h, set: { aliases: ['ACG'] } };
  const state = aliases => U.stateOf({ ...row, aliases }, S.toEntry(row), rec).state;
  assert.equal(state([]), 'before'); assert.equal(state(['ACG']), 'after'); assert.equal(state(['Other']), 'changed');
  assert.equal(S.toEntry({ ...row, aliases: ['ACG'] }).h, h);
});

test('list filter: a typed local-script name or alias keeps the gym, whatever the accents or case', async () => {
  const el = () => new Proxy(function(){}, { get: (_, k) => (k === Symbol.toPrimitive ? () => '' : el()), apply: () => el(), set: () => true });
  globalThis.document = globalThis.document || el();   // filters.js imports modules that look up elements when they load
  globalThis.location = globalThis.location || { search: '', pathname: '/', hash: '', href: 'http://localhost/' };
  const { matches } = await import('../js/modules/filters.js');
  const f = text => ({ types: new Set(['indoor-bouldering']), text });
  const g = { id: 'a', name: 'Banana Climbing (Shangdi)', name_local: '香蕉攀岩(上地店)', aliases: ['Köln Block'], suburb: 'Haidian', state: 'BEIJING', country: 'CN', types: ['indoor-bouldering'], lat: 40, lng: 116 };
  for (const q of ['香蕉攀岩', 'koln block', 'banana']) assert.ok(matches(g, f(q)), q);
  assert.ok(!matches(g, f('Rock Palace')));
  for (const aliases of [undefined, null, 'text']) assert.ok(matches({ ...g, name_local: null, aliases }, f('banana')), 'a row without them still works');
});

test('staged alias batches: every name is new to search, and search finds its gym by it', async () => {
  const { buildSearchIndex, querySearchIndex } = await import('../js/modules/search-index.js');
  const names = new Map(fs.readFileSync(path.join(ROOT, 'import/index/gym-index.ndjson'), 'utf8').trim().split(/\r?\n/).map(l => { const g = JSON.parse(l); return [g.id, g]; }));
  for (const n of [1, 2]) for (const l of fs.readFileSync(path.join(ROOT, `import/batches/2026-12-24-gym-aliases-${n}/records.ndjson`), 'utf8').trim().split(/\r?\n/)) {
    const r = JSON.parse(l), g = names.get(r.id);
    if (!g) continue;   // retired since
    const idx = buildSearchIndex([{ ...g, aliases: r.set.aliases }]);
    for (const a of r.set.aliases) assert.equal(querySearchIndex(idx, a).gym.length, 1, `${g.name}: ${a}`);
  }
});

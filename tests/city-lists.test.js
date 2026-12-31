// City, region and country lists: open now first, climbing types, day pass prices.   node --test "tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

let reads = [], answer = async () => ({ data: [], error: null });
const query = () => {
  const q = { calls: [] };
  for (const m of ['select', 'eq', 'not', 'order']) q[m] = (...a) => { q.calls.push([m, ...a]); return q; };
  q.range = (from, to) => { reads.push({ calls: q.calls, from, to }); return answer(from); };
  return q;
};
globalThis.window = { sb: { from: () => query() }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
const quiet = async fn => { const e = console.error; console.error = () => {}; try { await fn(); } finally { console.error = e; } };
const html = () => import('../js/modules/page-html.js');
const gym = (id, extra = {}) => ({ id, name: id, suburb: 'Shibuya', types: ['indoor-bouldering', 'lead-climbing'], ...extra });
const item = (id, state, extra = {}) => ({ g: gym(id), ctx: { href: '/gym/' + id, region: 'Tokyo', facts: true, hours: state ? { state, text: state === 'open' ? 'Open · until 10pm' : 'Closed · opens 6am' } : null, ...extra } });

test('open gyms come first; closed and unknown keep their order after them', async () => {
  const { openFirst } = await html();
  assert.deepEqual(openFirst([item('a', 'closed'), item('b', null), item('c', 'open'), item('d', 'closed'), item('e', 'open')]).map(i => i.g.id), ['c', 'e', 'a', 'b', 'd']);
});

test('a place row and card say open or closed, the types and the price; nothing is claimed when unknown', async () => {
  const { pageRowHtml, pageCardHtml } = await html();
  for (const build of [pageRowHtml, pageCardHtml]) {
    const i = item('a', 'open', { pass: '¥1,900 <adult>' }), out = build(i.g, i.ctx);
    assert.match(out, /hours-state--open[^>]*data-hours-id="a"/);
    assert.match(out, />Indoor bouldering</);
    assert.match(out, /type-tag--lead/);
    assert.match(out, /data-pass-id="a"><span class="visually-hidden">Day pass: <\/span>¥1,900 &lt;adult&gt;</);
    const u = item('b', null), none = build(u.g, u.ctx);
    assert.ok(!/hours-state/.test(none));
    assert.match(none, /data-pass-id="b"><\/span>/, 'an empty slot, filled if a price arrives');
  }
});

test('other lists (saved, climbed, nearby) are unchanged', async () => {
  const { pageRowHtml, pageCardHtml } = await html();
  const ctx = { href: '/gym/a', region: 'Tokyo' };
  for (const out of [pageRowHtml(gym('a'), ctx), pageCardHtml(gym('a'), ctx)]) assert.ok(!/gym-pass|page-row-facts|page-row--facts|hours-state/.test(out));
});

test('the order is explained only when it differs from A to Z', async () => {
  const { placePageHtml } = await html();
  const page = gyms => placePageHtml({ title: 'Tokyo', meta: '', gyms });
  assert.match(page([item('a', 'open'), item('b', 'closed')]), /Open now first/);
  assert.ok(!/Open now first/.test(page([item('a', 'open'), item('b', 'open')])));
  assert.ok(!/Open now first/.test(page([item('a', null), item('b', 'closed')])));
});

test('a price stored with broken characters is left out; real ones pass', async () => {
  const { listDayPass } = await import('../js/modules/gym-info.js');
  for (const bad of ['SesiÃ³n 7 â‚¬', 'Day pass â‚¬12', '5â€“14']) assert.equal(listDayPass(bad), '', bad);
  for (const ok of ['€16 adult', 'Pass journée 15 €', 'Diária R$ 55,00', '1250 ₽', '90 Kč', '¥1,900', 'Pâques 12 €', '45 zł']) assert.equal(listDayPass(ok), ok);
  assert.equal(listDayPass(null), '');
});

test('prices: one read per country, approved gyms only, all pages, retried after an error', async () => {
  const { loadDayPasses } = await import('../js/modules/data-load.js');
  answer = async from => ({ data: from === 0 ? Array.from({ length: 1000 }, (_, i) => ({ id: 'g' + i, day_pass: '€1' })) : [{ id: 'last', day_pass: '€2' }], error: null });
  const [a, b] = await Promise.all([loadDayPasses('DE'), loadDayPasses('DE')]);
  assert.equal(a, b); assert.equal(a.size, 1001); assert.equal(a.get('last'), '€2');
  assert.equal(reads.length, 2);
  assert.ok(reads[0].calls.some(c => c.join() === 'eq,status,approved') && reads[0].calls.some(c => c.join() === 'eq,country,DE'));
  await quiet(async () => {
    answer = async () => ({ data: null, error: new Error('down') });
    assert.equal((await loadDayPasses('JP')).size, 0);
    answer = async () => ({ data: [{ id: 'x', day_pass: '¥1' }], error: null });
    assert.equal((await loadDayPasses('JP')).size, 1);
  });
});

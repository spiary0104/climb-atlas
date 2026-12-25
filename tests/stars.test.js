// The star field behind the globe (js/modules/stars.js): the pure half.   node --test "tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const mod = import(pathToFileURL(path.join(__dirname, '..', 'js/modules/stars.js')).href);
const cam = (o) => ({ lng: 0, lat: 0, zoom: 1, bearing: 0, pitch: 0, ...o });
const at = (lng, lat) => { const r = Math.PI / 180; return { x: Math.cos(lat * r) * Math.cos(lng * r), y: Math.cos(lat * r) * Math.sin(lng * r), z: Math.sin(lat * r) }; };
const place = (m, star, c) => { const [hit] = m.visibleStars([star], cam({ zoom: -4, ...c }), 1000, 800); return hit && [Math.round(hit.x), Math.round(hit.y)]; };

test('the sky is the same on every visit and every star is a direction', async () => {
  const m = await mod;
  assert.deepEqual(m.makeStars(50), m.makeStars(50));
  for (const s of m.makeStars()) assert.ok(Math.abs(Math.hypot(s.x, s.y, s.z) - 1) < 1e-9 && s.size < 6 && s.alpha < 1);
});

test('stars show around the globe, never on it, and are gone when it covers the map', async () => {
  const m = await mod;
  const stars = m.makeStars();
  for (const [w, h] of [[1000, 800], [375, 755]]) {
    const seen = m.visibleStars(stars, cam({ lng: 30, lat: 20 }), w, h), r = m.globeRadius(1, 20, h);
    assert.ok(seen.length > 5, `${w}x${h}: ${seen.length}`);
    for (const s of seen) assert.ok(Math.hypot(s.x - w / 2, s.y - h / 2) >= r);
    assert.equal(m.visibleStars(stars, cam({ zoom: 6 }), w, h).length, 0);
  }
  assert.deepEqual(m.visibleStars(stars, cam(), 0, 0), []);
});

test('stars turn with the globe, with no jump at the date line', async () => {
  const m = await mod;
  const star = at(200, 0);   // beyond the globe, 20 degrees off the line of sight of a camera above 0, 0
  const [x0, y0] = place(m, star, {});
  assert.equal(y0, 400);
  const [x1] = place(m, star, { lng: 5 });
  assert.ok(x0 < 500 && x1 > x0, 'turning east moves the far side the other way to the near side');
  assert.deepEqual(place(m, star, { lng: 180.01 - 180 }), place(m, star, { lng: -359.99 }));
  const [bx, by] = place(m, star, { bearing: 90 });
  assert.ok(Math.abs(bx - 500) <= 1 && Math.abs(by - 400) > 100, 'bearing turns the sky with the map');
  assert.ok(place(m, at(180, 10), { pitch: 10 })[1] !== place(m, at(180, 10), {})[1], 'pitch tilts it');
});

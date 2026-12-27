// Directions: Amap for mainland China (converted to GCJ-02), Google Maps everywhere else.   node --test "tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const load = async () => ({ ...(await import('../js/modules/utils.js')), ...(await import('../js/modules/geo.js')) });

// [lng, lat] of 16 listed gyms from Urumqi to Harbin, then what Amap's marker link turned them into with coordinate=wgs84
// (read from its redirect, 2026-12-27).
const AMAP = [
  [87.58543, 43.859266, 87.588316, 43.860476],
  [104.119623, 30.39976, 104.122151, 30.397275],
  [106.586303, 29.550707, 106.589996, 29.547817],
  [109.009102, 34.282906, 109.014033, 34.281519],
  [113.381683, 22.935214, 113.38719, 22.932632],
  [113.935, 22.528, 113.939867, 22.52497],
  [114.243243, 22.720508, 114.248082, 22.717675],
  [116.281417, 40.03566, 116.287478, 40.0369],
  [116.440366, 39.914652, 116.446567, 39.916024],
  [117.256354, 31.830549, 117.261839, 31.828539],
  [119.950668, 31.86311, 119.955377, 31.861002],
  [120.285485, 31.538263, 120.290068, 31.536338],
  [121.2329, 31.041, 121.237314, 31.038882],
  [121.428, 31.2286, 121.432633, 31.226749],
  [121.49924, 31.0841, 121.503662, 31.082008],
  [126.661157, 45.759567, 126.667179, 45.761552]
];

test('toGcj02 agrees with Amap to within 5 m across China, and the shift is never small', async () => {
  const { toGcj02, distanceKm } = await load();
  for (const [lng, lat, aLng, aLat] of AMAP) {
    const p = toGcj02(lat, lng);
    const off = distanceKm(p, { lat: aLat, lng: aLng }) * 1000;
    assert.ok(off < 5, `${lat},${lng}: ${off.toFixed(2)} m from Amap`);
    assert.ok(distanceKm(p, { lat, lng }) * 1000 > 100, 'unconverted coordinates would be wrong');
  }
});

test('a gym in mainland China: an Amap route to the converted point, labelled with the local name', async () => {
  const { directionsUrl, toGcj02 } = await load();
  const g = { country: 'CN', lat: 39.914652, lng: 116.440366, name: 'Field', name_local: '日坛, 攀岩&馆 #1' };
  const u = new URL(directionsUrl(g)), p = toGcj02(g.lat, g.lng);
  assert.equal(u.origin + u.pathname, 'https://uri.amap.com/navigation');
  assert.equal(u.searchParams.get('to'), `${p.lng.toFixed(6)},${p.lat.toFixed(6)},日坛 攀岩&馆 #1`, 'lng,lat,name with no comma inside the name');
  assert.equal(u.searchParams.get('mode'), 'car');
  assert.ok(new URL(directionsUrl({ ...g, name_local: null })).searchParams.get('to').endsWith(',Field'));
});

test('everywhere else, Hong Kong, Macau and Taiwan included, keeps Google Maps with the stored point', async () => {
  const { directionsUrl } = await load();
  for (const country of ['HK', 'MO', 'TW', 'JP', 'GB']) {
    assert.equal(directionsUrl({ country, lat: 22.3, lng: 114.17, name: 'X' }), 'https://www.google.com/maps/dir/?api=1&destination=22.3%2C114.17');
  }
});

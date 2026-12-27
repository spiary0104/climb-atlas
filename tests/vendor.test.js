// Fonts and libraries are served from this site: a blocked or hanging CDN used to leave the page blank (audit P0-1).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

test('the libraries are byte-identical to the published versions (hashes the site used as SRI)', () => {
  const want = {
    'maplibre-gl-5.24.0.js': '5+cfbwT0iiub6VsQAdn6yz16nr6sDiQoHx6tm4O8OVYXHYOxcffFmCJBL0dgdvGp',
    'maplibre-gl-5.24.0.css': 'uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK',
    'supercluster-8.0.1.min.js': 'HkQmq7PC2BUVUkCsRUnOyzpliMb5M4pVPnjEiyI92tdS8buRHN6ZnehP1n1Acj84',
    'supabase-js-2.117.2.min.js': 'WgXwGL6fUsYJWNaKJgVbrJKGRQwc1vieh2oy4kw9nXqpNDz3tdSsqEYUgeHD/NuF',
  };
  const dir = path.join(ROOT, 'assets', 'vendor');
  assert.deepEqual(fs.readdirSync(dir).filter(f => !f.startsWith('LICENSE')).sort(), Object.keys(want).sort());
  for (const [f, h] of Object.entries(want)) assert.equal(crypto.createHash('sha384').update(fs.readFileSync(path.join(dir, f))).digest('base64'), h, f);
});

test('no page loads a stylesheet, script or font from another host', () => {
  const langs = ['', 'de/', 'es/', 'fr/', 'ja/', 'ko/', 'pt-br/', 'zh-cn/', 'zh-tw/'];
  const pages = ['index.html', '404.html', ...langs.flatMap(l => ['about', 'privacy', 'terms', 'delete-account'].map(p => l + p + '.html'))];
  for (const f of pages) {
    const html = read(f);
    assert.doesNotMatch(html, /<script[^>]+src="https?:/, f);
    assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"[^>]+href="https?:/, f);
    assert.doesNotMatch(html, /unpkg|jsdelivr|fonts\.g(?:oogleapis|static)|Google Fonts/, f);
  }
  assert.doesNotMatch(read('js/modules/map.js'), /unpkg|jsdelivr/);
});

test('every font file in fonts.css exists and is woff2, and every file is used', () => {
  const used = new Set([...read('css/fonts.css').matchAll(/url\(([^)]+)\)/g)].map(m => { assert.match(m[1], /^\.\.\/assets\/fonts\//); return path.basename(m[1]); }));
  const dir = path.join(ROOT, 'assets', 'fonts');
  assert.deepEqual([...used].sort(), fs.readdirSync(dir).filter(f => f.endsWith('.woff2')).sort());
  for (const f of used) assert.equal(fs.readFileSync(path.join(dir, f)).toString('latin1', 0, 4), 'wOF2', f);
});

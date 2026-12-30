// Text damaged by one wrong decoding: UTF-8 bytes read as Windows-1252 ("10 €" stored as "10 â‚¬", "10:00–22:00" as "10:00â€“22:00").
// looksGarbled() lets the validator refuse such text; garble() reproduces the damage exactly, so an encoding repair can prove that
// production holds the damaged form of the recorded value and nothing else (updater.js). Pure, no dependencies.
'use strict';
// Windows-1252 bytes 0x80-0x9f; the five undefined ones (81 8d 8f 90 9d) stay C1 controls, as decoders do.
const HIGH = [0x20ac, 0x81, 0x201a, 0x192, 0x201e, 0x2026, 0x2020, 0x2021, 0x2c6, 0x2030, 0x160, 0x2039, 0x152, 0x8d, 0x17d, 0x8f, 0x90, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x2dc, 0x2122, 0x161, 0x203a, 0x153, 0x9d, 0x17e, 0x178];
const garble = s => [...Buffer.from(s, 'utf8')].map(b => String.fromCharCode(b >= 0x80 && b < 0xa0 ? HIGH[b - 0x80] : b)).join('');
// The same for a value: text, or an hours object (day by day). Plain ASCII text is its own damaged form.
const garbleValue = v => typeof v === 'string' ? garble(v) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, garble(x)]));

// A UTF-8 sequence spelled in Windows-1252: a lead character followed by its continuation characters. Two-byte leads are only the ones
// that occur in practice (Â Ã Ä Å Ð Ñ), so real text such as "CAFÉ–BAR" is not refused. U+FFFD is text that was already lost.
const CONT = '[\\u0080-\\u00bf' + String.fromCharCode(...HIGH.filter(c => c > 0xff)) + ']';
const GARBLED = new RegExp(`[ÂÃÄÅÐÑ]${CONT}|[â-ï]${CONT}{2}|[ð-ô]${CONT}{3}|\\ufffd`);
const looksGarbled = s => typeof s === 'string' && GARBLED.test(s);

// Paths of every garbled text inside a record: ["set.hours.mon", ...].
function garbledPaths(v, at = '') {
  if (typeof v === 'string') return looksGarbled(v) ? [at] : [];
  if (!v || typeof v !== 'object') return [];
  return Object.entries(v).flatMap(([k, x]) => garbledPaths(x, at ? at + '.' + k : k));
}

module.exports = { garble, garbleValue, looksGarbled, garbledPaths };

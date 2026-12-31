// How people phrase a search: "climbing gym chengdu", "bouldering in Tokyo", "Kletterhalle München", "東京ボルダリング",
// "成都攀岩馆". Takes the words that only say "a climbing gym" out, so what is left (the place) can be matched. Pure, unit-tested.
// The text as typed is always searched too (search-index.js), so a gym that is called "The Climbing Hangar" keeps its place.
import { fold, wordStarts } from './geo.js';

const set = s => new Set(s.split(' '));
// Words that mean climbing or a gym, in the interface languages (folded: no accents, lower case).
const GENERIC = set('gym gyms climb climbs climbing climber climbers bouldering boulders bouldergym bouldergyms '
  + 'bouldern boulderhalle boulderhallen klettern kletterhalle kletterhallen kletterzentrum boulderzentrum '
  + 'escalade grimpe escalada escalar rocodromo rocodromos bulder gimnasio gimnasios academia academias ginasio ginasios '
  + 'arrampicata klimhal boulderhal ' + ['ジム', '짐', '암장'].map(fold).join(' '));
// These also name places or gyms (Boulder, Colorado), so they come out only when leaving them in finds no place.
const AMBIGUOUS = set('boulder bloc bloque');
// Small words that mean nothing next to the ones above; dropped only at the edge of what is left, so "Rio de Janeiro" stays whole.
const FILLER = set('in at near nearby me around the a an of for to best top good indoor indoors rock sport wall walls center centre centers '
  + 'centres hall halls place places im zum beste besten halle hallen salle salles mur murs d de des du en au aux a dans meilleure sala salas centro '
  + 'centros muro em no na das dos do melhor mejor mejores');
// Chinese, Japanese and Korean are written without spaces, so these are cut out of the middle of a word too. Longest first.
const CJK_GENERIC = ['攀岩馆', '攀岩館', '抱石馆', '抱石館', '攀岩场', '攀岩場', '室内攀岩', '室內攀岩', '攀岩', '抱石', '岩馆', '岩館',
  'ボルダリングジム', 'クライミングジム', 'ボルダリング', 'ボルダー', 'クライミング',
  '클라이밍장', '클라이밍짐', '클라이밍센터', '클라이밍', '볼더링짐', '볼더링장', '볼더링', '실내암벽등반', '암벽등반', '암벽장']
  .map(fold).sort((a, b) => b.length - a.length);
const CJK_TAIL = new RegExp('(' + ['の', 'で', '的', '附近', '市内', '市', '시'].map(fold).join('|') + ')$', 'u');

export const normalize = s => wordStarts(s).join(' ');

// "climbing gym in chengdu" -> ["in chengdu", "chengdu"], best guess first; [] when nothing generic was typed or nothing else was.
export function phraseCores(text){
  let s = fold(text), cut = false;
  for(const w of CJK_GENERIC) if(s.includes(w)){ s = s.split(w).join(' \u0000 '); cut = true; }
  const words = s.split('\u0000').map(part => wordStarts(part));
  const out = [];
  const add = segments => {
    const all = segments.flat();
    if(!all.length || all.every(w => FILLER.has(w))) return;
    const trimmed = segments.map(seg => {
      let a = 0, b = seg.length;
      while(a < b && FILLER.has(seg[a])) a++;
      while(b > a && FILLER.has(seg[b - 1])) b--;
      return seg.slice(a, b);
    }).flat();
    for(const c of [all, trimmed, trimmed.map(w => [...w].length > 2 ? w.replace(CJK_TAIL, '') || w : w)]){
      const core = c.join(' ');
      if(core && !out.includes(core)) out.push(core);
    }
  };
  const tiers = [w => GENERIC.has(w), w => GENERIC.has(w) || AMBIGUOUS.has(w)];
  for(const generic of tiers){
    let removed = cut;
    const segments = [];
    for(const part of words){
      let seg = [];
      for(const w of part){ if(generic(w)){ removed = true; segments.push(seg); seg = []; } else seg.push(w); }
      segments.push(seg);
    }
    if(removed) add(segments);
  }
  // "成都市", "서울시": the city with its administrative ending, without any generic word.
  const typed = normalize(text), bare = words.flat().map(w => [...w].length > 2 ? w.replace(CJK_TAIL, '') || w : w).join(' ');
  if(!cut && bare && bare !== typed && !out.includes(bare)) out.push(bare);
  return out;
}

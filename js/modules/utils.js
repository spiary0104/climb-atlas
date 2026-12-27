// Small shared helpers: HTML escaping, directions links, toast.
// escapeHtml / safeUrl live in html-safe.js (pure, unit-tested); re-exported so existing imports keep working.
export { escapeHtml, safeUrl } from './html-safe.js';
import { toGcj02 } from './geo.js';

// Deliberately just destination + lat/lng, no origin -- Google Maps fills
// the origin in as the visitor's current location. Works off coordinates
// alone so it doesn't depend on a spot having a verified street address.
// Mainland China goes to Amap, because Google Maps is blocked there. Amap's route link has no coordinate setting (it ignores
// coordinate=wgs84, unlike the marker link in visit-html.js), so the point is converted here. callnative=0: Amap's web page
// works without its app and offers to open it. https://lbs.amap.com/api/uri-api/guide/travel/route
// Hong Kong, Macau and Taiwan have their own country codes and keep Google Maps.
export function directionsUrl(g){
  if(g.country === 'CN' && Number.isFinite(g.lat) && Number.isFinite(g.lng)){
    const p = toGcj02(g.lat, g.lng);
    const name = String(g.name_local || g.name || '').replace(/[,，\s]+/g, ' ').trim();     // a comma separates the parts of `to`
    return `https://uri.amap.com/navigation?to=${p.lng.toFixed(6)},${p.lat.toFixed(6)}${name ? ',' + encodeURIComponent(name) : ''}&mode=car&src=bouldeer&callnative=0`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(g.lat+','+g.lng)}`;
}

// --- toast ---
let hideTimer = null, restoreTimer = null;
let pendingAction = null;   // {message, label, onAction}: a toast with an action stays until it is used, and returns after a plain toast

export function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;                   // also removes an action button
  t.classList.remove('toast--action');
  t.classList.add('show');
  clearTimeout(hideTimer); clearTimeout(restoreTimer);
  hideTimer = setTimeout(()=>{
    t.classList.remove('show');
    if(pendingAction) restoreTimer = setTimeout(()=>paintActionToast(t), 400);   // after the fade-out
  }, 2400);
}

// A toast with one action button (the "newer version is ready" prompt). It does not time out: the person decides when.
export function showActionToast(message, label, onAction){
  pendingAction = { message, label, onAction };
  clearTimeout(hideTimer); clearTimeout(restoreTimer);
  paintActionToast(document.getElementById('toast'));
}

function paintActionToast(t){
  if(!pendingAction) return;
  const { message, label, onAction } = pendingAction;
  t.textContent = '';
  const text = document.createElement('span');
  text.textContent = message;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-tertiary toast-action';
  btn.textContent = label;
  btn.addEventListener('click', ()=>{
    pendingAction = null;
    onAction();
  });
  t.append(text, btn);
  t.classList.add('toast--action', 'show');
}

// After account deletion: forget this device's Bouldeer data (drafts, recent searches, camera, welcome flags...).
// The language is a device preference and stays. Service-worker caches hold only public data and are left alone.
export function clearDeviceData(local, session){
  try{
    const keys = [];
    for(let i = 0; i < local.length; i++){ const k = local.key(i); if(k && k.startsWith('bouldeer_') && k !== 'bouldeer_lang' && k !== 'bouldeer_map_style') keys.push(k); }
    keys.forEach(k => local.removeItem(k));
  }catch(e){ /* storage unavailable: nothing to clear */ }
  try{ session.removeItem('bouldeer_milestone_shown'); }catch(e){ /* same */ }
}

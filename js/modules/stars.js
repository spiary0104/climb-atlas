// The quiet star field behind the globe (DESIGN.md sec. 7.7a). Stars are fixed directions around the globe, drawn on one
// canvas under MapLibre's and redrawn only when the camera moves, so they turn with the globe and never animate by
// themselves. Nothing is drawn once the globe covers the map. The first half is pure (tests/stars.test.js).

const COUNT = 420;             // over the whole sky; roughly a sixth is in view at a time
const SPREAD = 0.5;            // px per radian / longer map side: the stars drift at about the pace of the globe's surface
const CAMERA_DISTANCE = 1.5;   // MapLibre's default field of view: the camera sits 1.5 map heights away
const RAD = Math.PI / 180;

// Fixed seed: every visit has the same sky. Mostly specks; about one in four is a small four-point star.
export function makeStars(count = COUNT, seed = 7){
  let s = seed;
  const rnd = () => { s = (s + 0x6D2B79F5) | 0; let r = Math.imul(s ^ (s >>> 15), 1 | s); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  return Array.from({ length: count }, () => {
    const z = rnd() * 2 - 1, a = rnd() * 2 * Math.PI, r = Math.sqrt(1 - z * z), point = rnd() < 0.24;
    return { x: r * Math.cos(a), y: r * Math.sin(a), z, point, size: point ? 3.2 + rnd() * 2.6 : 0.8 + rnd() * 0.8, alpha: 0.5 + rnd() * 0.45 };
  });
}

// The globe's radius on screen, in px, seen in perspective from straight above.
export function globeRadius(zoom, lat, h){
  const r = 512 * 2 ** zoom / (2 * Math.PI) / Math.max(0.05, Math.cos(lat * RAD));
  return r / Math.sqrt(1 + 2 * r / (CAMERA_DISTANCE * h));
}

// The stars in view for a camera { lng, lat, zoom, bearing, pitch } on a w x h map: [{ star, x, y }].
export function visibleStars(stars, cam, w, h){
  if(!(w > 0 && h > 0)) return [];
  const disc = globeRadius(cam.zoom, cam.lat, h);
  if(disc >= Math.hypot(w, h) / 2) return [];
  const g = cam.lng * RAD, l = cam.lat * RAD, b = (cam.bearing || 0) * RAD, p = (cam.pitch || 0) * RAD;
  const mix = (u, m, v, n) => [u[0] * m + v[0] * n, u[1] * m + v[1] * n, u[2] * m + v[2] * n];
  const out = [Math.cos(l) * Math.cos(g), Math.cos(l) * Math.sin(g), Math.sin(l)];
  const east = [-Math.sin(g), Math.cos(g), 0];
  const north = [-Math.sin(l) * Math.cos(g), -Math.sin(l) * Math.sin(g), Math.cos(l)];
  const right = mix(east, Math.cos(b), north, -Math.sin(b)), ahead = mix(north, Math.cos(b), east, Math.sin(b));
  const forward = mix(ahead, Math.sin(p), out, -Math.cos(p)), up = mix(ahead, Math.cos(p), out, Math.sin(p));
  const dot = (s, v) => s.x * v[0] + s.y * v[1] + s.z * v[2];
  const scale = SPREAD * Math.max(w, h), found = [];
  for(const star of stars){
    const depth = dot(star, forward);
    if(depth < 0.1) continue;
    const dx = scale * dot(star, right) / depth, dy = -scale * dot(star, up) / depth;
    if(Math.abs(dx) > w / 2 + 5 || Math.abs(dy) > h / 2 + 5) continue;
    if(!p && Math.hypot(dx, dy) < disc) continue;   // behind the globe (tilted, the globe itself hides them)
    found.push({ star, x: w / 2 + dx, y: h / 2 + dy });
  }
  return found;
}

// ----- drawing -----
function drawStar(ctx, { star, x, y }){
  const r = star.size;
  ctx.globalAlpha = star.alpha;
  ctx.beginPath();
  if(star.point){
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  }else ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fill();
}

// Puts the star field under a MapLibre map; color() is read again whenever the map style changes.
export function addStars(gl, color){
  const box = gl.getContainer(), canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  if(!ctx) return;
  canvas.className = 'map-stars';
  canvas.setAttribute('aria-hidden', 'true');
  box.prepend(canvas);
  const stars = makeStars();
  let w = 0, h = 0, drawn = false;
  const draw = () => {
    const c = gl.getCenter();
    const seen = visibleStars(stars, { lng: c.lng, lat: c.lat, zoom: gl.getZoom(), bearing: gl.getBearing(), pitch: gl.getPitch() }, w, h);
    if(drawn) ctx.clearRect(0, 0, w, h);
    seen.forEach(s => drawStar(ctx, s));
    drawn = seen.length > 0;
  };
  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = box.clientWidth; h = box.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);   // also clears it and resets the context
    ctx.scale(dpr, dpr);
    ctx.fillStyle = color();
    draw();
  };
  gl.on('style.load', fit);
  gl.on('resize', fit);
  gl.on('move', draw);
}

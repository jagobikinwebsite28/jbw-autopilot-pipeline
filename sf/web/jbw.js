// ---------- JBW: props, karakter, dan helper untuk reel stick-figure ----------
// timing.js (dibuat build.sh dari timing.json) memberi ST (mulai tiap kalimat, detik suara) dan VOICE (durasi suara).
const L0 = 1.2;                      // cover janji manfaat 0 sampai 1,2 detik, suara mulai di L0
const S = i => L0 + ST[i];           // waktu video untuk kalimat ke-i
const END = L0 + VOICE + 0.6;        // akhir video
const BLUE = '#2f63c9', ORANGE = '#f08a24', GREEN = '#3fa35b', RED = '#e0392f', YEL = '#f2b52a', CREAM = '#fff4df', PURPLE = '#7a4bc4';
const pk = (lt, t0, d = .35) => backOut(clamp((lt - t0) / d));
const fadeIn = (lt, t0, d = .25) => clamp((lt - t0) / d);

function card(ctx, x, y, w, h, fill, r = 30, lw = 6) {
  rrect(ctx, x + 8, y + 12, w, h, r); ctx.fillStyle = 'rgba(30,10,40,.18)'; ctx.fill();
  rrect(ctx, x, y, w, h, r); fillStroke(ctx, fill, lw);
}
// pill label centred on (x,y)
function pill(ctx, str, x, y, size, fill, col = '#fff', s = 1) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * 1.1, h = size * 1.6;
  card(ctx, -w / 2, -h / 2, w, h, fill, h / 2, 6);
  text(ctx, str, 0, size * .06, size, col);
  ctx.restore();
}
function bigText(ctx, str, x, y, size, fill = '#fff', s = 1) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
  text(ctx, str, 0, 0, size, fill, INK, size * .2);
  ctx.shadowColor = 'transparent'; text(ctx, str, 0, 0, size, fill, INK, 0);
  ctx.restore();
}
function drawGround(ctx, y, col = '#cfc6b4', street = true) {
  ctx.fillStyle = col; ctx.fillRect(-2000, y, 5080, 3000);
  line(ctx, -2000, y, 3080, y, 6);
  if (street) { ctx.fillStyle = '#5d5b66'; ctx.fillRect(-2000, y + 160, 5080, 3000); line(ctx, -2000, y + 160, 3080, y + 160, 6); for (let x = -1900; x < 3000; x += 260) { rrect(ctx, x, y + 300, 140, 18, 9); ctx.fillStyle = '#f4f1e8'; ctx.fill(); } }
}
function awning(ctx, x0, y0, w, h, cols) {
  const n = Math.max(4, Math.round(w / 70)), sw = w / n;
  for (let i = 0; i < n; i++) {
    ctx.beginPath(); ctx.moveTo(x0 + i * sw, y0); ctx.lineTo(x0 + (i + 1) * sw, y0); ctx.lineTo(x0 + (i + 1) * sw, y0 + h);
    ctx.arc(x0 + (i + .5) * sw, y0 + h, sw / 2, 0, Math.PI); ctx.closePath(); fillStroke(ctx, cols[i % 2], 5);
  }
}
// store front, centred at x, standing on y
function drawStore(ctx, x, y, w, h, o = {}) {
  const x0 = x - w / 2, top = y - h;
  rrect(ctx, x0, top, w, h, 6); fillStroke(ctx, o.wall || CREAM, 6);
  ctx.save(); rrect(ctx, x0, top, w, h, 6); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.10)'; ctx.fillRect(x0 + w * .72, top, w, h); ctx.restore();
  // sign
  const sh = Math.max(70, h * .16);
  card(ctx, x0 - 20, top - sh - 10, w + 40, sh, o.signCol || GREEN, 14, 6);
  if (o.sign) { ctx.font = `700 ${sh * .5}px Poppins`; let fs = sh * .5; while (ctx.measureText(o.sign).width > w - 20 && fs > 14) { fs -= 2; ctx.font = `700 ${fs}px Poppins`; } text(ctx, o.sign, x, top - sh / 2 - 6, fs, '#fff'); }
  awning(ctx, x0 - 10, top + 6, w + 20, h * .1, o.awn || ['#fff', o.signCol || GREEN]);
  // windows with goods
  const wy = top + h * .28, wh = h * .38, ww = w * .3;
  for (const wx of [x0 + w * .06, x0 + w * .64]) {
    rrect(ctx, wx, wy, ww, wh, 6); fillStroke(ctx, '#bfe6f8', 5);
    for (let r = 0; r < 2; r++) { line(ctx, wx + 6, wy + wh * (r + 1) / 2.6 + 18, wx + ww - 6, wy + wh * (r + 1) / 2.6 + 18, 5, '#9a6a3c'); for (let k = 0; k < 3; k++) { rrect(ctx, wx + 16 + k * (ww - 30) / 3, wy + wh * (r + 1) / 2.6 - 14, (ww - 50) / 3, 32, 4); fillStroke(ctx, o.goods ? o.goods[(r * 3 + k) % o.goods.length] : '#a9a39a', 4); } }
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(wx + 10, wy + wh - 10); ctx.lineTo(wx + ww * .45, wy + 10); ctx.lineTo(wx + ww * .6, wy + 10); ctx.lineTo(wx + 25, wy + wh - 10); ctx.fill();
  }
  // door
  const dw = w * .22; rrect(ctx, x - dw / 2, y - h * .5, dw, h * .5, [8, 8, 0, 0]); fillStroke(ctx, '#9fd6ee', 5);
  line(ctx, x, y - h * .5, x, y, 4); circle(ctx, x + dw * .32, y - h * .25, 6); fillStroke(ctx, YEL, 3);
}
function drawShelf(ctx, x, y, w, h, rows = 3) {
  rrect(ctx, x, y, w, h, 8); fillStroke(ctx, '#e7d3b0', 6);
  ctx.fillStyle = 'rgba(80,40,10,.12)'; ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
  for (let r = 1; r < rows; r++) { rrect(ctx, x - 8, y + r * h / rows - 8, w + 16, 16, 6); fillStroke(ctx, '#c9a274', 5); }
  rrect(ctx, x - 8, y + h - 8, w + 16, 16, 6); fillStroke(ctx, '#c9a274', 5);
}
// ---- products (s = 1 is ~130 px tall, drawn standing on y) ----
function prodMilk(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-38, 0], [-38, -95], [-20, -125], [20, -125], [38, -95], [38, 0]]); fillStroke(ctx, '#fff', 5); rrect(ctx, -38, -70, 76, 40, 0); fillStroke(ctx, BLUE, 4); circle(ctx, 0, -50, 11); fillStroke(ctx, '#fff', 3); ctx.restore(); }
function prodCoffee(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-45, 0], [-40, -115], [40, -115], [45, 0]]); fillStroke(ctx, '#8a5a3a', 5); rrect(ctx, -46, -125, 92, 18, 4); fillStroke(ctx, '#6a4028', 4); ellipse(ctx, 0, -55, 16, 22, .3); fillStroke(ctx, '#d9a25e', 4); line(ctx, -6, -72, 6, -38, 3); ctx.restore(); }
function prodPizza(ctx, x, y, s) { ctx.save(); ctx.translate(x, y - 60); ctx.scale(s, s); path(ctx, [[-60, -50], [60, -50], [0, 70]]); fillStroke(ctx, '#f2c14e', 5); rrect(ctx, -66, -62, 132, 22, 11); fillStroke(ctx, '#c9843f', 5); for (const [a, b] of [[-22, -20], [18, -14], [-2, 20]]) { circle(ctx, a, b, 11); fillStroke(ctx, RED, 3); } ctx.restore(); }
function prodFish(ctx, x, y, s) { ctx.save(); ctx.translate(x, y - 55); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-75, 0); ctx.quadraticCurveTo(-10, -55, 50, 0); ctx.quadraticCurveTo(-10, 55, -75, 0); fillStroke(ctx, '#e3a040', 5); path(ctx, [[45, 0], [85, -32], [80, 32]]); fillStroke(ctx, '#e3a040', 5); circle(ctx, -45, -6, 6); ctx.fillStyle = INK; ctx.fill(); for (let i = 0; i < 3; i++) line(ctx, -20 + i * 18, -22, -26 + i * 18, 22, 3, 'rgba(120,60,10,.5)'); ctx.restore(); }
function prodJar(ctx, x, y, s, col = RED, lab = 'SAMBAL') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -34, -128, 68, 24, 6); fillStroke(ctx, '#d8dde6', 5); rrect(ctx, -42, -108, 84, 108, 14); fillStroke(ctx, col, 5); rrect(ctx, -34, -78, 68, 38, 6); fillStroke(ctx, '#fff', 4); text(ctx, lab, 0, -58, 15, INK); ctx.restore(); }
function prodLoaf(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-72, -45); ctx.quadraticCurveTo(-70, -100, 0, -100); ctx.quadraticCurveTo(70, -100, 72, -45); ctx.lineTo(70, 0); ctx.closePath(); fillStroke(ctx, '#d9963a', 5); for (const k of [-30, 0, 30]) line(ctx, k - 10, -78, k + 10, -58, 4, '#a66a24'); ctx.restore(); }
function prodChips(ctx, x, y, s, col = YEL, lab = 'KERIPIK') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-48, -120); for (let i = 0; i <= 6; i++) ctx.lineTo(-48 + i * 16, -120 + (i % 2) * 8); ctx.lineTo(50, 0); for (let i = 6; i >= 0; i--) ctx.lineTo(-48 + i * 16 + 2, (i % 2) * -8); ctx.closePath(); fillStroke(ctx, col, 5); rrect(ctx, -38, -76, 76, 34, 6); fillStroke(ctx, '#fff', 4); text(ctx, lab, 0, -58, 13, INK); ctx.restore(); }
function prodBox(ctx, x, y, s, col = '#a9a39a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -40, -110, 80, 110, 6); fillStroke(ctx, col, 5); rrect(ctx, -28, -80, 56, 30, 4); fillStroke(ctx, '#fff', 4); ctx.restore(); }
function priceTag(ctx, x, y, s, str, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.08); path(ctx, [[-110, -55], [80, -55], [125, 0], [80, 55], [-110, 55]]); fillStroke(ctx, col, 6); circle(ctx, 82, 0, 12); fillStroke(ctx, '#fff', 4); text(ctx, str, -15, 4, 58, '#fff'); ctx.restore(); }
function flagUS(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -8, -20, 16, 420, 6); fillStroke(ctx, '#d8dde6', 5); circle(ctx, 0, -26, 14); fillStroke(ctx, YEL, 4);
  const fw = 300, fh = 190, wave = i => Math.sin(t * 5 + i * .03) * 10 * (i / fw);
  ctx.save(); ctx.beginPath(); ctx.moveTo(8, 0); for (let i = 0; i <= fw; i += 10) ctx.lineTo(8 + i, wave(i)); for (let i = fw; i >= 0; i -= 10) ctx.lineTo(8 + i, fh + wave(i)); ctx.closePath(); ctx.clip();
  for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#fff' : '#d8443a'; ctx.fillRect(0, k * fh / 7 - 12, fw + 20, fh / 7 + 1); }
  ctx.fillStyle = '#244a9a'; ctx.fillRect(0, -15, 130, fh * .55 + 15); ctx.fillStyle = '#fff'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { circle(ctx, 25 + i * 28, 14 + j * 30, 5); ctx.fill(); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(8, 0); for (let i = 0; i <= fw; i += 10) ctx.lineTo(8 + i, wave(i)); for (let i = fw; i >= 0; i -= 10) ctx.lineTo(8 + i, fh + wave(i)); ctx.closePath(); fillStroke(ctx, null, 6);
  ctx.restore();
}
function mapPin(ctx, x, y, s, col = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -45, -55, -70, -55, -100); ctx.arc(0, -100, 55, Math.PI, 0); ctx.bezierCurveTo(55, -70, 30, -45, 0, 0); fillStroke(ctx, col, 6); circle(ctx, 0, -100, 22); fillStroke(ctx, '#fff', 5); ctx.restore(); }
function calCard(ctx, x, y, s, mon, day) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); card(ctx, -120, -130, 240, 260, '#fff', 24); ctx.save(); rrect(ctx, -120, -130, 240, 260, 24); ctx.clip(); ctx.fillStyle = RED; ctx.fillRect(-130, -140, 260, 85); ctx.restore(); rrect(ctx, -120, -130, 240, 260, 24); fillStroke(ctx, null, 6); line(ctx, -120, -55, 120, -55, 6); text(ctx, mon, 0, -92, 44, '#fff'); text(ctx, day, 0, 40, 120, INK); for (const k of [-60, 60]) { rrect(ctx, k - 10, -150, 20, 44, 8); fillStroke(ctx, '#d8dde6', 5); } ctx.restore(); }
function bulb(ctx, x, y, s, glow = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 260); g.addColorStop(0, `rgba(255,240,150,${.7 * glow})`); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.fillRect(-270, -270, 540, 540); ctx.restore();
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .4; line(ctx, Math.cos(a) * 125, Math.sin(a) * 125, Math.cos(a) * (150 + 20 * glow), Math.sin(a) * (150 + 20 * glow), 10, `rgba(242,181,42,${glow})`); } }
  ctx.beginPath(); ctx.arc(0, 0, 95, Math.PI * .78, Math.PI * .22); ctx.lineTo(38, 110); ctx.lineTo(-38, 110); ctx.closePath(); fillStroke(ctx, glow > .3 ? '#ffe46b' : '#eee', 7);
  for (let i = 0; i < 3; i++) { rrect(ctx, -42, 110 + i * 24, 84, 22, 8); fillStroke(ctx, '#b9bcc6', 5); }
  ctx.beginPath(); ctx.moveTo(-25, 100); ctx.lineTo(-25, 30); ctx.lineTo(-8, 50); ctx.lineTo(8, 30); ctx.lineTo(25, 50); ctx.lineTo(25, 100); ctx.lineWidth = 5; ctx.strokeStyle = '#c97a1a'; ctx.stroke();
  ellipse(ctx, -40, -40, 18, 32, .5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  ctx.restore();
}
function heart(ctx, x, y, s, col = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 35); ctx.bezierCurveTo(-60, -5, -45, -60, 0, -30); ctx.bezierCurveTo(45, -60, 60, -5, 0, 35); fillStroke(ctx, col, 5); ctx.restore(); }
function tinyHouse(ctx, x, y, s, col = '#f6d27a', roof = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -50, -70, 100, 70, 4); fillStroke(ctx, col, 5); path(ctx, [[-64, -66], [0, -118], [64, -66]]); fillStroke(ctx, roof, 5); rrect(ctx, -14, -40, 28, 40, 3); fillStroke(ctx, '#8a5a3a', 4); ctx.restore(); }
function miniTruck(ctx, x, y, s, col = ORANGE, flip = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); rrect(ctx, -70, -70, 90, 60, 6); fillStroke(ctx, col, 5); rrect(ctx, 20, -55, 45, 45, [12, 12, 4, 4]); fillStroke(ctx, '#fff', 5); rrect(ctx, 32, -48, 24, 18, 4); fillStroke(ctx, '#bfe6f8', 3); for (const k of [-45, 40]) { circle(ctx, k, -8, 14); fillStroke(ctx, '#333', 5); } ctx.restore(); }
function skyline(ctx, y, col = '#9fc3dc', seed = 4) { const R = rng(seed); let x = -700; while (x < 1800) { const w = 90 + R() * 120, h = 220 + R() * 520; rrect(ctx, x, y - h, w, h + 10, 0); fillStroke(ctx, col, 4); ctx.fillStyle = 'rgba(255,255,255,.45)'; for (let i = 14; i < w - 20; i += 34) for (let j = 30; j < h - 20; j += 46) ctx.fillRect(x + i, y - h + j, 16, 22); x += w + 14; } }
// stick figure presets
const OWNER = { cols: [BLUE, BLUE], hat: 'none', belt: false, vest: '#fff4df' };
const BUYER = { cols: PAL.purple, hat: 'none', belt: false };
const BUYER2 = { cols: PAL.red, hat: 'none', belt: false };
const CLERK = { cols: PAL.green, hat: 'none', belt: false, vest: '#fff4df' };
const NEIGH = { cols: [ORANGE, ORANGE], hat: 'none', belt: false };
const NEIGH2 = { cols: PAL.yellow, hat: 'none', belt: false };

// ---- helper adegan ----
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const SCR = ctx => ctx.setTransform(1, 0, 0, 1, 0, 0);
const GY = 1500; // ground line

function streetBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.top || '#4aaeea', o.bot || '#d7f0fb', -400, 1400);
  if (o.sun) { applyCam(ctx, cam, .1); drawSun(ctx, o.sun[0], o.sun[1], o.sun[2], t, .8); }
  applyCam(ctx, cam, .15); drawCloud(ctx, 160 + t * 6, 300, 110, 1); drawCloud(ctx, 820 + t * 4, 190, 85, 2); drawCloud(ctx, 1100 + t * 5, 470, 60, 3, .9);
  if (o.city) { applyCam(ctx, cam, .35); skyline(ctx, GY - 40, o.cityCol || '#a9c9e0', o.seed || 4); }
  applyCam(ctx, cam, 1); drawGround(ctx, GY, o.ground || '#d9cdb6', o.street !== false);
}
function interiorBG(ctx, cam, wall = '#fbe7c6', floor = '#e7c79a') {
  applyCam(ctx, cam, .2); ctx.fillStyle = wall; ctx.fillRect(-2000, -2000, 5080, 5000);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let x = -1000; x < 2200; x += 180) ctx.fillRect(x, -2000, 70, 5000);
  applyCam(ctx, cam, 1); ctx.fillStyle = floor; ctx.fillRect(-2000, GY, 5080, 3000); line(ctx, -2000, GY, 3080, GY, 6);
  ctx.strokeStyle = 'rgba(120,70,20,.25)'; ctx.lineWidth = 4; for (let k = 1; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-2000, GY + k * k * 12); ctx.lineTo(3080, GY + k * k * 12); ctx.stroke(); }
}
const GOODS = [RED, YEL, GREEN, BLUE, ORANGE, PURPLE];
function shelfOfLocal(ctx, x, y, w, h, lt, t0 = -9, n = 4) {
  drawShelf(ctx, x, y, w, h, 3);
  const items = [prodJar, prodCoffee, prodLoaf, prodChips, prodMilk, prodBox];
  for (let r = 0; r < 3; r++) for (let k = 0; k < n; k++) {
    const s = pk(lt, t0 + (r * n + k) * .05, .3); if (s <= 0) continue;
    const f = items[(r * 2 + k) % items.length]; const ix = x + w * (k + .5) / n, iy = y + (r + 1) * h / 3 - 10;
    const sc = (h / 3 - 30) / 130 * s;
    if (f === prodJar) f(ctx, ix, iy, sc, GOODS[(r + k) % 6], ''); else if (f === prodChips) f(ctx, ix, iy, sc, GOODS[(r + k + 1) % 6], ''); else if (f === prodBox) f(ctx, ix, iy, sc, GOODS[(r + k) % 6]); else f(ctx, ix, iy, sc);
  }
}


// ---- penutup standar: ajakan FOLLOW (aturan Sasq 3 Des 2026, menggantikan "tulis di komentar") ----
// Pakai sebagai adegan terakhir: SHOTS.push({ start: S(n), end: END, tr: 'cut', draw(ctx, lt, t) { followScene(ctx, lt, t, 1.2); } });
// tTap = detik (relatif adegan) saat tombol Follow ditekan; samakan dengan kata "follow" di kalimat penutup.
function followScene(ctx, lt, t, tTap = 1.2) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.0], [4, 1.05]]) };
  applyCam(ctx, cam, .1); drawSky(ctx, '#3f7be0', '#a9d4f5', -400, 1800);
  applyCam(ctx, cam, .3); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * .15; line(ctx, 540, 820, 540 + Math.cos(a) * 1600, 820 + Math.sin(a) * 1600, 90, 'rgba(255,255,255,.07)'); }
  applyCam(ctx, cam, 1);
  const tapped = lt > tTap;
  // kartu profil
  const s = pk(lt, .1, .4); if (s > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(s, s);
    card(ctx, -400, -260, 800, 520, '#fff', 44, 7);
    circle(ctx, 0, -130, 92); fillStroke(ctx, BLUE, 7); circle(ctx, 0, -130, 106); ctx.lineWidth = 9; ctx.strokeStyle = ORANGE; ctx.stroke();
    text(ctx, 'JBW', 0, -126, 64, '#fff');
    text(ctx, 'Jago Bikin Website', 0, 10, 54, INK); text(ctx, '@jagobikinwebsite_official', 0, 66, 34, '#6b6570', null, 0, 'Poppins', 700);
    const bs = tapped ? 1 + .12 * Math.max(0, 1 - (lt - tTap) * 5) : 1 - .06 * clamp((lt - tTap + .12) / .12);
    ctx.save(); ctx.translate(0, 170); ctx.scale(bs, bs);
    rrect(ctx, -230, -52, 460, 104, 52); fillStroke(ctx, tapped ? '#e9e6ee' : BLUE, 6);
    text(ctx, tapped ? '✓ Mengikuti' : '+ Follow', 0, 4, 52, tapped ? INK : '#fff');
    ctx.restore(); ctx.restore(); }
  // jari menekan tombol
  if (lt > tTap - .8 && lt < tTap + .9) { const k = kf(lt, [[tTap - .8, 0], [tTap - .05, 1], [tTap + .15, .92], [tTap + .9, 1]]);
    const hx = lerp(900, 600, k), hy = lerp(1300, 960, k); ctx.save(); ctx.translate(hx, hy); ctx.rotate(-.5);
    rrect(ctx, -26, -10, 52, 130, 26); fillStroke(ctx, '#f6f2ea', 6); rrect(ctx, -46, 60, 92, 120, 40); fillStroke(ctx, '#f6f2ea', 6); ctx.restore(); }
  if (tapped) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, d = 120 + (lt - tTap) * 420, al = clamp(1 - (lt - tTap) / .9); if (al > 0) { ctx.save(); ctx.globalAlpha = al; heart(ctx, 540 + Math.cos(a) * d * 1.4, 930 + Math.sin(a) * d * .7, .55, i % 2 ? RED : ORANGE); ctx.restore(); } } }
  // pemilik bisnis bersorak
  [[230, OWNER], [850, NEIGH]].forEach(([x, who], i) => { const j = tapped ? -Math.abs(Math.sin((lt - tTap) * 7 + i)) * 40 : 0;
    drawStick(ctx, C(who, { x, y: 1480 + j, s: 380, face: { eyes: tapped ? 'happy' : 'normal', mouth: tapped ? 'grin' : 'smile', look: [i ? -1 : 1, -.4] }, arms: tapped ? { L: [2.8, .2], R: [2.8, .2] } : { L: [.3, -.1], R: [1.9, -.4] } })); });
  SCR(ctx);
  bigText(ctx, 'follow buat konten', 540, 250, 80, '#fff', pk(lt, .05));
  pill(ctx, 'khusus para pemilik bisnis', 540, 370, 56, ORANGE, '#fff', pk(lt, .35));
}

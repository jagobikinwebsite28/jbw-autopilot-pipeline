// Contoh reel stick-figure: Whole Foods Daily Shop (Sasq pilih gaya ini 3 Des 2026). Pakai S(i), L0, END dari jbw.js.
const SHOTS = [];
// COVER: janji manfaat
SHOTS.push({ start: 0, end: S(0), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.02 + lt * .05 };
  streetBG(ctx, t, cam, { sun: [880, 260, 70] });
  applyCam(ctx, cam, 1); drawStore(ctx, 540, GY, 760, 620, { sign: 'TOKOMU', signCol: BLUE, awn: ['#fff', ORANGE], goods: GOODS });
  shelfOfLocal(ctx, 180, GY - 330, 230, 330, lt, 9);
  drawStick(ctx, C(OWNER, { x: 830, y: GY + 40, s: 520, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.3, -.1], R: [2.6, .3] } }));
  SCR(ctx); card(ctx, 70, 250, 940, 330, BLUE, 44, 7);
  text(ctx, 'Bedakan tokomu', 540, 360, 104, '#fff'); pill(ctx, 'pakai produk lokal', 540, 485, 66, ORANGE);
} });
// s0: barang sama persis dengan toko sebelah
SHOTS.push({ start: S(0), end: S(1), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1080 + hh[1], z: kf(lt, [[0, .92], [3.5, 1.05]]) };
  streetBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawStore(ctx, 280, GY, 470, 560, { sign: 'TOKOMU', signCol: BLUE, goods: ['#a9a39a'] });
  drawStore(ctx, 820, GY, 470, 560, { sign: 'TOKO SEBELAH', signCol: '#8d8790', goods: ['#a9a39a'] });
  const turn = lt > 1.2 ? 1 : -.2;
  drawStick(ctx, C(OWNER, { x: 430, y: GY + 170, s: 600, headTilt: turn > 0 ? .08 : 0, face: { eyes: lt > 1.2 ? 'wide' : 'normal', look: [turn, 0], mouth: lt > 1.2 ? 'o' : 'flat', browUp: lt > 1.2 ? 1 : 0 }, arms: { L: [.3, -.1], R: lt > 1.4 ? [1.9, -.4] : [.3, -.1] } }));
  if (lt > 1.6) sweat(ctx, 560, GY + 170 - 560, 30, fadeIn(lt, 1.6));
  // tanda sama
  const e = pk(lt, 1.9); if (e > 0) { ctx.save(); ctx.translate(550, 1000); ctx.scale(e, e); card(ctx, -70, -70, 140, 140, YEL, 70, 6); line(ctx, -35, -15, 35, -15, 12); line(ctx, -35, 18, 35, 18, 12); ctx.restore(); }
  SCR(ctx); pill(ctx, 'barangnya sama persis?', 540, 300, 64, '#fff', INK, pk(lt, .3));
} });
// s1: pembeli cuma bandingin harga
SHOTS.push({ start: S(1), end: S(2), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .04 };
  interiorBG(ctx, cam, '#e6f1f8', '#cfd7de');
  applyCam(ctx, cam, 1);
  const lookR = Math.sin(lt * 4.2) > 0 ? 1 : -1;
  priceTag(ctx, 250, 620, pk(lt, .25) * 1.15, '10rb', RED); priceTag(ctx, 830, 620, pk(lt, .6) * 1.15, '9rb', GREEN);
  drawStick(ctx, C(BUYER, { x: 540, y: 2150, s: 1450, shadow: false, headTilt: lookR * .08, face: { eyes: 'normal', look: [lookR, -.3], mouth: 'flat', browAng: .15 }, arms: { L: [.3, -.1], R: { ik: [.18, -.75], bend: -1 } }, armLen: 1.1 }));
  SCR(ctx); pill(ctx, 'cuma bandingin harga', 540, 300, 62, '#fff', RED, pk(lt, .9));
} });
// s2: Amerika, Whole Foods, Daily Shop
SHOTS.push({ start: S(2), end: S(3), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0] + lt * 8, y: 1050 + hh[1], z: kf(lt, [[0, .95], [5, 1.08]]) };
  streetBG(ctx, t, cam, { city: true, sun: [860, 250, 60] });
  applyCam(ctx, cam, 1);
  flagUS(ctx, 120, GY - 520, pk(lt, .05) * 1.0, t);
  const sp = pk(lt, 2.0, .45); if (sp > 0) { ctx.save(); ctx.translate(640, GY); ctx.scale(sp, sp); drawStore(ctx, 0, 0, 560, 560, { sign: 'DAILY SHOP', signCol: GREEN, awn: ['#fff', GREEN], goods: GOODS }); ctx.restore(); }
  if (lt > 2.2) { const k = clamp((lt - 2.2) / 2); drawStick(ctx, C(BUYER2, { x: lerp(1150, 900, k), y: GY + 120, s: 420, legs: k < 1 ? walkLegs(t) : undefined, arms: k < 1 ? walkArms(t) : undefined, face: { eyes: 'normal', look: [-1, 0], mouth: 'smile' } })); }
  SCR(ctx);
  bigText(ctx, 'Amerika', 600, 280, 92, '#fff', pk(lt, .1));
  bigText(ctx, 'Whole Foods', 540, 420, 112, '#7be08f', pk(lt, .9));
  pill(ctx, 'Daily Shop: toko kecil', 540, 560, 56, ORANGE, '#fff', pk(lt, 2.9));
} });
// s3: cabang ke-13, Queens New York, 18 Desember
SHOTS.push({ start: S(3), end: S(4), tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, .82], [4.6, .9]]) };
  streetBG(ctx, t, cam, { city: true, cityCol: '#b5cfe2', seed: 9 });
  applyCam(ctx, cam, 1);
  drawStore(ctx, 540, GY, 520, 520, { sign: 'DAILY SHOP', signCol: GREEN, awn: ['#fff', GREEN], goods: GOODS });
  const drop = kf(lt, [[1.5, -900], [1.85, 0, easeIn]]); if (lt > 1.5) { mapPin(ctx, 540, GY - 640 + drop, 1.4); if (lt > 1.85 && lt < 2.3) puff(ctx, 540, GY - 640, 60 + (lt - 1.85) * 100, t, '#fff', 5, 1 - (lt - 1.85) / .45); }
  SCR(ctx);
  const b = pk(lt, .2); if (b > 0) { ctx.save(); ctx.translate(250, 420); ctx.scale(b, b); ctx.rotate(-.08); card(ctx, -165, -95, 330, 190, '#fff', 30); text(ctx, 'cabang', 0, -38, 44, '#7a7480'); text(ctx, 'ke-13', 0, 38, 84, ORANGE); ctx.restore(); }
  pill(ctx, 'Queens, New York', 540, 640, 52, RED, '#fff', pk(lt, 1.9));
  const cs = pk(lt, 3.0); if (cs > 0) calCard(ctx, 820, 410, cs * 1.0, 'DES', '18');
} });
// s4: 350+ produk lokal
SHOTS.push({ start: S(4), end: S(5), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1060 + hh[1], z: kf(lt, [[0, 1.0], [5.8, 1.1]]) };
  interiorBG(ctx, cam);
  applyCam(ctx, cam, 1);
  shelfOfLocal(ctx, 90, 760, 420, 660, lt, .4, 3); shelfOfLocal(ctx, 570, 760, 420, 660, lt, 1.0, 3);
  drawStick(ctx, C(CLERK, { x: 540, y: GY + 260, s: 520, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
  SCR(ctx);
  pill(ctx, 'menurut Whole Foods', 540, 260, 48, '#fff', INK, pk(lt, .05));
  const n = Math.round(350 * easeOut(clamp((lt - 1.6) / 1.4))); if (lt > 1.6) bigText(ctx, `${n}+`, 540, 430, 170, YEL, 1 + .08 * Math.max(0, 1 - Math.abs(lt - 3.05) * 6));
  pill(ctx, 'produk lokal', 540, 600, 60, GREEN, '#fff', pk(lt, 3.3));
} });
// s5: 115+ pemasok sekitar
SHOTS.push({ start: S(5), end: S(6), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.12], [4.8, .98]]) };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#9fd47a'; ctx.fillRect(-1500, -1500, 4080, 5000);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 14; i++) { ellipse(ctx, (i * 337) % 1400 - 150, (i * 523) % 1900 + 100, 120, 60); ctx.fill(); }
  const cx = 540, cy = 1050, N = 12;
  for (let i = 0; i < N; i++) { const a = i / N * TAU - Math.PI / 2, r = 380 + (i % 2) * 60; const hx = cx + Math.cos(a) * r, hy = cy + Math.sin(a) * r * 1.05;
    ctx.save(); ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 60; line(ctx, hx, hy - 40, cx, cy - 60, 7, 'rgba(255,255,255,.85)'); ctx.restore();
    const hs = pk(lt, .3 + i * .08); if (hs > 0) tinyHouse(ctx, hx, hy, .8 * hs, ['#f6d27a', '#fff', '#f4b6a8'][i % 3], [RED, BLUE, ORANGE][i % 3]);
    const k = ((lt - 1 - i * .13) % 1.8) / 1.8; if (lt > 1 + i * .13 && k > 0) miniTruck(ctx, lerp(hx, cx, k), lerp(hy - 20, cy - 60, k), .6, [ORANGE, BLUE, GREEN][i % 3], Math.cos(a) > 0 ? -1 : 1);
  }
  ctx.save(); ctx.translate(cx, cy + 90); ctx.scale(.42, .42); drawStore(ctx, 0, 0, 520, 520, { sign: 'DAILY SHOP', signCol: GREEN, awn: ['#fff', GREEN], goods: GOODS }); ctx.restore();
  SCR(ctx); pill(ctx, '115+ pemasok sekitar', 540, 300, 62, GREEN, '#fff', pk(lt, 2.6));
} });
// s6: susu, kopi, pizza, ikan asap
SHOTS.push({ start: S(6), end: S(7), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1 + lt * .03 };
  interiorBG(ctx, cam, '#fde9d2');
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(CLERK, { x: 540, y: 1350, s: 560, shadow: false, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [2.2, .4], R: [2.2, .4] } }));
  rrect(ctx, 40, 1180, 1000, 360, 20); fillStroke(ctx, '#c98b4e', 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(48, 1188, 984, 30);
  const items = [[.6, 'susu', (c, x, y, s) => prodMilk(c, x, y, s)], [1.3, 'kopi', (c, x, y, s) => prodCoffee(c, x, y, s)], [2.0, 'pizza', (c, x, y, s) => prodPizza(c, x, y, s)], [3.0, 'ikan asap', (c, x, y, s) => prodFish(c, x, y, s)]];
  items.forEach(([t0, lab, f], i) => { const s = pk(lt, t0); if (s <= 0) return; const x = 160 + i * 253; f(ctx, x, 1175, 1.25 * s); });
  SCR(ctx);
  items.forEach(([t0, lab], i) => pill(ctx, lab, 160 + i * 253 + (i === 3 ? -30 : 0), 1440, 40, '#fff', INK, pk(lt, t0 + .1)));
  pill(ctx, 'semua dari daerah sekitar', 540, 300, 52, ORANGE, '#fff', pk(lt, .2));
} });
// s7: pembelajaran
SHOTS.push({ start: S(7), end: S(8), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.0], [5, 1.08]]) };
  applyCam(ctx, cam, .1); drawSky(ctx, '#ffd9a8', '#fff3de', -400, 1600);
  applyCam(ctx, cam, 1);
  const on = clamp((lt - .5) / .25);
  drawStick(ctx, C(OWNER, { x: 540, y: 2120, s: 1100, shadow: false, headTilt: on > 0 ? -.05 : .06, face: on > 0 ? { eyes: 'wide', mouth: 'grin', look: [0, -1], browUp: 1 } : { eyes: 'normal', mouth: 'flat', look: [.6, -.6], browAng: .2 }, arms: { L: [.3, -.1], R: on > 0 ? [2.8, .2] : { ik: [.14, -.75], bend: -1 } } }));
  bulb(ctx, 540, 840 - on * 15, .62 + pk(lt, .5) * .14, on, t);
  SCR(ctx);
  pill(ctx, 'Pembelajaran', 540, 260, 70, ORANGE, '#fff', pk(lt, .05));
  const k = pk(lt, 1.4); if (k > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); card(ctx, -460, -150, 920, 300, '#fff', 40); text(ctx, 'bedakan tokomu lewat', 0, -55, 62, INK); text(ctx, 'produk khas daerahmu', 0, 50, 70, BLUE); ctx.restore(); }
} });
// s8: pembeli punya alasan datang
SHOTS.push({ start: S(8), end: S(9), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1050 + hh[1], z: 1 + lt * .04 };
  streetBG(ctx, t, cam, { sun: [880, 250, 60] });
  applyCam(ctx, cam, 1);
  drawStore(ctx, 420, GY, 680, 600, { sign: 'TOKOMU', signCol: BLUE, awn: ['#fff', ORANGE], goods: GOODS });
  shelfOfLocal(ctx, 120, GY - 300, 200, 300, lt, -9);
  const k = clamp(lt / 1.6);
  drawStick(ctx, C(BUYER, { x: lerp(1150, 720, easeOut(k)), y: GY + 150, s: 560, legs: k < 1 ? walkLegs(t, 10) : undefined, arms: k < 1 ? walkArms(t, 10) : { L: [.3, -.1], R: [2.5, .3] }, face: { eyes: k < 1 ? 'normal' : 'happy', look: [-1, 0], mouth: 'grin' } }));
  if (lt > 1.6) { const h = pk(lt, 1.6); heart(ctx, 780, GY + 150 - 640 - (lt - 1.6) * 40, 1.3 * h); }
  SCR(ctx); pill(ctx, 'ada alasan datang ke tokomu', 540, 300, 52, GREEN, '#fff', pk(lt, .2));
} });
// s9-s10: minimarket/kedai, ajak usaha kecil sekitar
SHOTS.push({ start: S(9), end: S(11), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1060 + hh[1], z: kf(lt, [[0, .9], [7.5, 1.0]]) };
  streetBG(ctx, t, cam, { top: '#5bbcef', ground: '#e0d2b4' });
  applyCam(ctx, cam, 1);
  drawStore(ctx, 540, GY, 640, 560, { sign: 'KEDAI', signCol: ORANGE, awn: ['#fff', RED], goods: ['#a9a39a'] });
  drawStick(ctx, C(OWNER, { x: 540, y: GY + 160, s: 520, face: { eyes: lt > 1.9 ? 'happy' : 'normal', mouth: 'grin', look: [lt > 1.9 ? 1 : 0, 0] }, arms: lt > 1.9 ? { L: [2.5, .3], R: [2.5, .3] } : { L: [.9, -2.2], R: [.9, -2.2] } }));
  const T10 = S(10) - S(9);
  const ppl = [[T10 + 1.2, -200, 160, NEIGH, (c, x, y, s) => prodJar(c, x, y, s, RED, 'SAMBAL'), 'sambal'], [T10 + 2.4, 1280, 920, NEIGH2, (c, x, y, s) => prodCoffee(c, x, y, s), 'kopi lokal'], [T10 + 3.4, -200, 330, BUYER2, (c, x, y, s) => prodLoaf(c, x, y, s), 'roti'], [T10 + 4.2, 1280, 720, CLERK, (c, x, y, s) => prodChips(c, x, y, s, YEL, 'KERIPIK'), 'keripik']];
  ppl.forEach(([t0, x0, x1, who, f, lab], i) => { if (lt < t0 - 1) return; const k = clamp((lt - (t0 - 1)) / 1); const x = lerp(x0, x1, easeOut(k)); const y = GY + 90 + (i % 2) * 40;
    drawStick(ctx, C(who, { x, y, s: 400, legs: k < 1 ? walkLegs(t, 11) : undefined, arms: { L: [.3, -.1], R: [2.3, .3] }, face: { eyes: 'happy', mouth: 'smile', look: [x1 < 540 ? 1 : -1, 0] } }));
    f(ctx, x, y - 500, .9 * pk(lt, t0 - .9)); if (lt > t0) pill(ctx, lab, x, y - 680, 34, '#fff', INK, pk(lt, t0)); });
  SCR(ctx);
  pill(ctx, 'punya minimarket atau kedai?', 540, 280, 54, '#fff', INK, pk(lt, .1));
  pill(ctx, 'ajak usaha kecil di sekitarmu', 540, 400, 50, GREEN, '#fff', pk(lt, T10 + .1));
} });
// s11: satu rak depan, label produk tetangga
SHOTS.push({ start: S(11), end: S(12), tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1080 + hh[1], z: kf(lt, [[0, 1.05], [3.7, 1.15]]) };
  streetBG(ctx, t, cam, { top: '#5bbcef', ground: '#e0d2b4' });
  applyCam(ctx, cam, 1);
  drawStore(ctx, 540, GY - 60, 900, 700, { sign: 'KEDAI', signCol: ORANGE, awn: ['#fff', RED], goods: ['#a9a39a'] });
  const rx = 150, ry = 880, rw = 520, rh = 600;
  drawShelf(ctx, rx, ry, rw, rh, 3);
  const its = [(c, x, y, s) => prodJar(c, x, y, s, RED, 'SAMBAL'), (c, x, y, s) => prodCoffee(c, x, y, s), (c, x, y, s) => prodLoaf(c, x, y, s), (c, x, y, s) => prodChips(c, x, y, s, YEL, 'KERIPIK')];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const s = pk(lt, .2 + (r * 3 + k) * .07); if (s > 0) its[(r + k) % 4](ctx, rx + rw * (k + .5) / 3, ry + (r + 1) * rh / 3 - 12, .95 * s); }
  const lab = pk(lt, 1.3, .4); if (lab > 0) { ctx.save(); ctx.translate(rx + rw / 2, ry - 40); ctx.rotate(-.04 * (1 - lab)); ctx.scale(lab, lab); card(ctx, -250, -55, 500, 110, ORANGE, 20); text(ctx, 'PRODUK TETANGGA', 0, 4, 50, '#fff'); ctx.restore(); }
  drawStick(ctx, C(OWNER, { x: 840, y: GY + 170, s: 560, face: { eyes: 'happy', mouth: 'grin', look: [-1, 0] }, arms: { L: lt < 1.4 ? { ik: [-.45, -.75], bend: 1 } : [2.5, .3], R: [.9, -2.2] } }));
  SCR(ctx); pill(ctx, 'satu rak paling depan', 540, 290, 56, '#fff', INK, pk(lt, .1));
} });
// s12-s13: dua kubu + tulis di komentar (GAYA LAMA: sejak 3 Des 2026 penutup reel = followScene(), lihat RUNBOOK)
SHOTS.push({ start: S(12), end: END, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1 };
  applyCam(ctx, cam, .1); drawSky(ctx, '#ffe7c2', '#fff6e6', -400, 1600);
  applyCam(ctx, cam, 1); ctx.fillStyle = BLUE; ctx.fillRect(-1000, -1000, 1540, 4000); ctx.fillStyle = ORANGE; ctx.fillRect(540, -1000, 1600, 4000);
  ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 10; i++) ctx.fillRect(-200 + i * 160 + ((t * 40) % 160), -1000, 60, 4000);
  const camp = (x0, t0, title, icon, cols) => { const s = pk(lt, t0); if (s <= 0) return; const cheer = lt > t0 + .5;
    ctx.save(); ctx.translate(x0, 660); ctx.scale(s, s); card(ctx, -220, -230, 440, 440, '#fff', 40); icon(ctx); title.forEach((w, i) => text(ctx, w, 0, 110 + i * 64, 58, cols)); ctx.restore();
    [-90, 90].forEach((dx, i) => { const j = cheer ? -Math.abs(Math.sin((lt - t0) * 7 + i)) * 40 : 0; drawStick(ctx, C(i ? BUYER : (x0 < 540 ? OWNER : NEIGH), { x: x0 + dx, y: 1300 + j, s: 340 * s, face: { eyes: 'happy', mouth: 'grin' }, arms: cheer ? { L: [2.8, .2], R: [2.8, .2] } : undefined })); }); };
  camp(275, .2, ['produk', 'umum'], c => { for (let i = 0; i < 3; i++) prodBox(c, -80 + i * 80, 20, .8, '#a9a39a'); }, BLUE);
  camp(805, 1.4, ['produk', 'lokal'], c => { prodJar(c, -90, 20, .7, RED, ''); prodCoffee(c, 0, 20, .7); prodChips(c, 90, 20, .7, YEL, ''); }, ORANGE);
  SCR(ctx);
  bigText(ctx, 'kamu tim mana?', 540, 300, 96, '#fff', pk(lt, .05));
  const tk = S(13) - S(12); const cs = pk(lt, tk); if (cs > 0) { ctx.save(); ctx.translate(540, 1430); ctx.scale(cs, cs); card(ctx, -350, -75, 700, 150, '#fff', 75); text(ctx, 'tulis di komentar', -30, 4, 62, INK); for (let i = 0; i < 3; i++) { circle(ctx, 250 + i * 30, 0, 8 + 3 * Math.max(0, Math.sin(t * 8 - i))); ctx.fillStyle = ORANGE; ctx.fill(); } ctx.restore(); }
} });

// 배경: 240×135 저해상도에 1픽셀씩 그린 뒤 4배로 키움 (폐허 사냥터, 빈티지 색)
function makeBackground() {
  const w = 240, h = 135, GROUND = 110;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // 매번 같은 배경
  const px = (x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); };
  const rect = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); };
  const Z = { sky: '#efe6d2', sky2: '#e6dcc6', far: '#ded3bb', far2: '#d3c7ae', tree: '#c4b89c', tree2: '#b3a68a',
              brick: '#d3c7ae', hi: '#e6dcc6', lo: '#b5a88e', mortar: '#9e927a', hole: '#857a66',
              moss: '#9aa07a', moss2: '#7c845e', ink: '#2b2621', slab: '#e4dac4', slab2: '#d6caaf', crack: '#a89c84',
              grass: '#8a9466', grass2: '#6a7450', flower: '#c8703f' };

  // 하늘 (위쪽 디더링)
  rect(0, 0, w, h, Z.sky);
  for (let y = 0; y < 34; y++) for (let x = 0; x < w; x++) if (y < 18 || (x + y) % 2 === 0 && y < 26 || (x % 4 === 0 && y % 2 === 0)) px(x, y, Z.sky2);
  // 먼 산
  for (let x = 0; x < w; x++) {
    const top = 62 + Math.round(Math.sin(x / 23) * 6 + Math.sin(x / 9 + 1) * 3);
    rect(x, top, 1, GROUND - top, Z.far); if (x % 2) px(x, top, Z.sky2);
  }
  // 먼 폐허 탑
  for (const [x, tw, th] of [[52, 10, 34], [78, 7, 22], [150, 12, 40], [178, 8, 26], [118, 6, 18]]) {
    const top = GROUND - 12 - th;
    rect(x, top, tw, th + 12, Z.far2);
    for (let i = 0; i < tw; i += 2) if (rnd() < 0.6) rect(x + i, top - 1 - Math.floor(rnd() * 3), 2, 3, Z.far2); // 부서진 꼭대기
    for (let y = top + 4; y < GROUND - 14; y += 8) rect(x + Math.floor(tw / 2) - 1, y, 2, 3, Z.tree2);       // 창문
  }
  // 수풀
  for (let x = 30; x < 212; x += 3) {
    const r = 3 + Math.floor(rnd() * 4), cy = GROUND - 4 - Math.floor(rnd() * 3);
    for (let y = -r; y <= r; y++) for (let xx = -r; xx <= r; xx++) if (xx * xx + y * y <= r * r)
      px(x + xx, cy + y, y < -r / 2 && (x + xx + y) % 2 ? Z.tree : y > r / 3 ? Z.tree2 : Z.tree);
  }
  // 안개
  g.fillStyle = 'rgba(239,230,210,.55)'; g.fillRect(0, GROUND - 14, w, 14);

  // 벽돌 그리기
  function brick(x, y, bw, bh) {
    if (rnd() < 0.05) { rect(x, y, bw, bh, Z.hole); return; }                     // 빠진 벽돌
    rect(x, y, bw, bh, Z.brick); rect(x, y, bw, 1, Z.hi); rect(x, y, 1, bh, Z.hi);
    rect(x, y + bh - 1, bw, 1, Z.lo); rect(x + bw - 1, y, 1, bh, Z.lo);
    if (rnd() < 0.15) { const mx = x + 1 + Math.floor(rnd() * (bw - 3)); px(mx, y + 1, Z.moss); px(mx + 1, y + 1, Z.moss2); px(mx, y + 2, Z.moss2); }
    if (rnd() < 0.1) { px(x + 3, y + 1, Z.crack); px(x + 4, y + 2, Z.crack); }
  }
  function wall(x0, x1, y0, y1, ragged) {
    rect(x0, y0, x1 - x0, y1 - y0, Z.mortar);
    for (let y = y0, row = 0; y < y1; y += 5, row++)
      for (let x = x0 - (row % 2 ? 5 : 0); x < x1; x += 10) {
        const bx = Math.max(x, x0), bw = Math.min(x + 9, x1) - bx;
        if (bw > 1) brick(bx, y, bw, Math.min(4, y1 - y));
      }
    if (ragged) for (let x = x0; x < x1; x += 2) rect(x, y0 - 1, 2, 1 + Math.floor(rnd() * 3), Z.sky);
  }
  // 양옆 무너진 벽
  wall(0, 30, 14, GROUND, false); wall(210, 240, 14, GROUND, false);
  for (let y = 14; y < 60; y += 1) { rect(30, y, Math.max(0, 8 - Math.floor((y - 14) / 5)), 1, Z.sky); }
  rect(30, 14, 1, GROUND - 14, Z.ink); rect(209, 14, 1, GROUND - 14, Z.ink);
  // 위쪽 돌보 (가운데 무너짐)
  wall(0, 98, 5, 15, false); wall(142, 240, 5, 15, false);
  for (let i = 0; i < 6; i++) { rect(98 + i, 5 + i, 1, 10 - i, Z.sky); rect(141 - i, 5 + i, 1, 10 - i, Z.sky); }
  rect(0, 15, 98, 1, Z.ink); rect(142, 15, 98, 1, Z.ink);
  // 덩굴
  for (const x of [12, 22, 40, 66, 90, 150, 171, 196, 214, 228]) {
    const len = 6 + Math.floor(rnd() * 18);
    for (let y = 16; y < 16 + len; y++) { px(x + (y % 4 === 0 ? 1 : 0), y, Z.moss2); if (y % 3 === 0) px(x + 1, y, Z.moss); }
  }

  // 바닥 돌판
  rect(0, GROUND, w, h - GROUND, Z.slab);
  rect(0, GROUND, w, 1, Z.ink);
  for (let y = GROUND + 1, row = 0; y < h; y += 6, row++) {
    rect(0, y + 5, w, 1, Z.crack);
    for (let x = (row % 2) * 9; x < w; x += 18) {
      rect(x, y, 1, 6, Z.crack);
      if (rnd() < 0.4) rect(x + 1, y, 17, 5, Z.slab2);
      rect(x + 1, y, 16, 1, Z.hi);
      if (rnd() < 0.15) { px(x + 6, y + 2, Z.crack); px(x + 7, y + 3, Z.crack); }
    }
  }
  // 풀과 꽃
  for (let x = 0; x < w; x += 1 + Math.floor(rnd() * 4)) {
    const hh = 1 + Math.floor(rnd() * 3);
    rect(x, GROUND - hh, 1, hh, rnd() < 0.5 ? Z.grass : Z.grass2);
    if (rnd() < 0.04) { px(x, GROUND - hh - 1, Z.flower); }
  }
  for (let i = 0; i < 14; i++) { const x = Math.floor(rnd() * w), y = GROUND + 3 + Math.floor(rnd() * 20); px(x, y, Z.lo); px(x + 1, y, Z.crack); }

  const big = document.createElement('canvas'); big.width = w * 4; big.height = h * 4;
  const b = big.getContext('2d'); b.imageSmoothingEnabled = false; b.drawImage(c, 0, 0, w * 4, h * 4);
  return big;
}

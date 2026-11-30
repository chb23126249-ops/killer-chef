// 도트 스프라이트: 글자 한 칸 = 픽셀 하나, '.' = 투명
const PAL = { // 빈티지: 채도 낮춘 갈색·크림 계열
  K: '#2b2621', W: '#f3ecdc', w: '#c9bea6', S: '#e8c3a0', H: '#5a4636', R: '#a8483a',
  L: '#8c6a4a', l: '#5a4232', Y: '#d8b25c', B: '#3e5a74', G: '#4a3c30', M: '#e6e2d6',
  m: '#a9a291', e: '#6f6a5e', F: '#8a6448', f: '#5a4232', P: '#c89a78', E: '#c8703f',
};

// 요리사: 원작풍 2등신 (큰 머리 + 토크 모자, 작은 몸), 식칼, 가죽 앞치마 (아래 두 줄 펄럭임)
const CHEF = [
  '...KKKKKK....',
  '..KWWWWWWK...',
  '..KWWWWWWK...',
  '..KwWWWWwK...',
  '.KRRRRRRRRK..',
  '.KSSSSSSSSK.M',
  '.KSSSKSSKSK.M',
  '.KSSSSSSSSK.M',
  '..KKSSSSKK.KM',
  '..KLLLYLLKSK.',
  '.KSKLLLLLKK..',
];
const CHEF_A = ['..KLLLLLLK...', '..KlKKKKlK...'];
const CHEF_B = ['.KLLLLLLK....', 'KlLKKKKlK....'];
const CHEF_LEGS = ['...KK..KK....'];

// 몬스터는 실루엣만 그리고 음영·외곽선은 자동으로 넣음.
// 소문자/기호 = 음영 영역(RAMP: 어둠·중간·밝음), 대문자 K W R Y = 고정색. 모두 왼쪽(요리사 쪽)을 봄
const MON_ART = {
  bear: [ // 와일드베어: 등뼈 가시, 엄니, 굵은 발톱
    '.............s...s...s',
    '............sss.sss.sss',
    '..##.......##############',
    '.####....#################',
    '.#####..###################',
    '###########################',
    '###K#######################',
    'K##########################',
    'bW#########################',
    '.bbb#####bbbbbbbb##########',
    '..bb####bbbbbbbbbb#########',
    '....####.bbbbbbbb.########',
    '....####..........#####',
    '....####..........#####',
    '...W#W#W.........W#W#W',
  ],
  boar: [ // 뿔멧돼지: 등갈기, 엄니, 이마 뿔
    '..W......sss.ss.s',
    '..WW..ssssssssssss',
    '...W##############',
    '..##################',
    '.###K################',
    '#########################',
    'K########################',
    '#b#######################',
    '.bbW####################',
    '..bb#####bbbbbb######',
    '....###.........###',
    '....###.........###',
    '....KKK.........KKK',
  ],
  chicken: [ // 불꽃닭: 불꽃 볏과 꼬리
    '....e.e.e',
    '...eeeeee',
    '....eeee',
    '...######',
    '..##K#####',
    'YY########',
    '.YR#######.........ee',
    '...#######.......eeee',
    '...########....eeeee',
    '...###bbbb##########',
    '...##bbbbbbb#######',
    '....#bbbbbbbb#####',
    '.....##bbbbb####',
    '......########',
    '.......Y...Y',
    '.......Y...Y',
    '......YYY.YYY',
  ],
  crab: [ // 바위집게: 돌 등딱지, 붉은 집게
    '..........K....K',
    '..........#....#',
    'bbb......########',
    'bbbb...############',
    '.bbb..##############',
    '..bbb################',
    '...bb################',
    '.....################bb',
    '.....bbbbbbbbbbbbbbbbb',
    '....b..b..b..b..b..b',
    '...b..b..b..b..b..b',
  ],
  truffle: [ // 송로골렘 (중간보스): 울퉁불퉁 갓 + 버섯 몸통
    '.......########',
    '....##############',
    '..####b#####b#######',
    '.#######b######b#####',
    '#####b#######b########',
    '######################',
    '..pppppppppppppppppp',
    '...pppKpppppppKppp',
    '...pppRpppppppRppp',
    '...ppppppKKKpppppp',
    '.pp.pppppppppppppp.pp',
    'ppp..pppppppppppp..ppp',
    'pp...pppppppppppp...pp',
    '.....pppppppppppp',
    '.....ppppp..ppppp',
    '....pppppp..pppppp',
  ],
  bull: [ // 용암황소 (보스): 용암 균열
    'W.....W',
    'WW...WW',
    '.WW#WW',
    '.######......############',
    '#######e###############e####',
    '##K###############e##########',
    '#R#####e####################',
    '########################e####',
    'bb##########e################',
    'bbK##########################',
    '.bb######################e###',
    '...######e#######e###########',
    '....#####..............#####',
    '....##e##..............##e##',
    '....#####..............#####',
    '....eeeee..............eeeee',
  ],
};
const RAMP = { // [어둠, 중간, 밝음]
  bear:    { '#': ['#4a3226', '#7a5238', '#a8784e'], b: ['#a0805e', '#c8a47c', '#e0c49c'], s: ['#9a8e78', '#cfc4aa', '#efe6d2'] },
  boar:    { '#': ['#3e3a40', '#635c62', '#8a8288'], b: ['#8a6a5a', '#b08878', '#d0a898'], s: ['#2a2428', '#4a3e44', '#6a5e64'] },
  chicken: { '#': ['#b0563a', '#d8784a', '#f0a070'], b: ['#c89a6a', '#e8c890', '#f8e4b8'], e: ['#a8483a', '#e07040', '#f8c060'] },
  crab:    { '#': ['#5e5a52', '#8a8478', '#b4ae9e'], b: ['#7a2e28', '#a8483a', '#d07058'] },
  truffle: { '#': ['#2e2420', '#4e3a30', '#6e5444'], b: ['#6e5444', '#8e7060', '#ae9080'], p: ['#b8a888', '#d8ccb0', '#f0e8d4'] },
  bull:    { '#': ['#2e2226', '#4a343a', '#6a4c52'], b: ['#6a4c52', '#8a6a6a', '#aa8a86'], e: ['#a8483a', '#e07040', '#f8c060'] },
};
const FIXED = { K: '#2b2621', W: '#f3ecdc', R: '#c8302a', Y: '#d8b25c' };

// 실루엣 → 음영(위 밝게, 아래 어둡게, 경계 디더링) + 1칸 외곽선
function shadeSprite(rows, ramp, tint) {
  const w = Math.max(...rows.map(r => r.length)) + 2, h = rows.length + 2;
  const at = (x, y) => (rows[y - 1] || '')[x - 1] || '.';
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const ch = at(x, y);
    let col = null;
    if (ch === '.') {
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => at(x + dx, y + dy) !== '.')) col = FIXED.K;
    } else if (FIXED[ch]) col = FIXED[ch];
    else {
      const r = ramp[ch];
      let up = 0, down = 0;
      while (at(x, y - up - 1) === ch) up++;
      while (at(x, y + down + 1) === ch) down++;
      const left = at(x - 1, y) !== ch;
      col = up === 0 || (left && up < 2) ? r[2] : down === 0 ? r[0] : down === 1 && (x + y) % 2 ? r[0] : r[1];
    }
    if (col) { g.fillStyle = tint && col !== FIXED.K ? tint : col; g.fillRect(x, y, 1, 1); }
  }
  return c;
}

function makeSprite(rows, colors = {}, tint) {
  const w = rows[0].length;
  rows.forEach((r, i) => { if (r.length !== w) throw new Error(`sprite row ${i}: ${r.length} != ${w} (${r})`); });
  const c = document.createElement('canvas'); c.width = w; c.height = rows.length;
  const x = c.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, i) => {
    if (ch === '.') return;
    x.fillStyle = tint && ch !== 'K' ? tint : (colors[ch] || PAL[ch]); x.fillRect(i, y, 1, 1);
  }));
  return c;
}
const SPR = {
  chefA: makeSprite([...CHEF, ...CHEF_A, ...CHEF_LEGS]),
  chefB: makeSprite([...CHEF, ...CHEF_B, ...CHEF_LEGS]),
  chefHurt: makeSprite([...CHEF, ...CHEF_A, ...CHEF_LEGS], {}, '#f3ecdc'),
};
// 잡으면 나오는 뼈다귀 고기
SPR.meat = makeSprite([
  '....KKKKK.......',
  '..KKbbbAAKK.....',
  '.KbbWbAAAAAK....',
  '.KbWbAAAAAAAK...',
  'KbbbAAAAAAAAK...',
  'KbAAAAAAAAAaK...',
  'KAAAAAAAAAaaK...',
  '.KAAAAAAAaaaK...',
  '.KaAAAAaaaaKK...',
  '..KKaaaaaKKWK...',
  '....KKKKK.KWWK..',
  '...........KWWKK',
  '............KWWK',
  '...........KWWwK',
  '...........KwKK.',
  '............K...',
], { A: '#b0603a', a: '#7e3e28', b: '#d8905c' });
for (const [k, rows] of Object.entries(MON_ART)) {
  SPR[k] = shadeSprite(rows, RAMP[k]);
  SPR[k + 'Flash'] = shadeSprite(rows, RAMP[k], '#f3ecdc');
}

// ---- 도트 버튼: 모서리 깎인 크림색 판 + 아래 두께. 눌리면 판이 2칸 내려가고 두께가 사라짐 ----
const ICONS = {
  left: ['...K...', '..KK...', '.KKKKKK', 'KKKKKKK', '.KKKKKK', '..KK...', '...K...'],
  knife: ['.......KK.', '......KMMK', '.....KMMK.', '....KMMK..', '...KMMK...', '..KMMK....', '.KlK......', 'KllK......', 'llK.......', 'l.........'],
};
ICONS.up = ICONS.left.map((_, y) => ICONS.left.map(r => r[y]).join(''));     // 왼쪽 화살표를 돌림
ICONS.down = [...ICONS.up].reverse();
function buttonSprite(icon, n, pressed) {
  const c = document.createElement('canvas'); c.width = n; c.height = n;
  const g = c.getContext('2d'), o = pressed ? 2 : 0, faceH = n - 4;
  const box = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  box(1, o, n - 2, n - o, PAL.K); box(0, o + 1, n, n - o - 2, PAL.K);          // 외곽선
  if (!pressed) box(1, n - 3, n - 2, 2, PAL.e);                                // 버튼 두께
  box(2, o + 1, n - 4, faceH, PAL.W); box(1, o + 2, n - 2, faceH - 2, PAL.W);  // 윗면
  box(2, o + faceH, n - 4, 1, PAL.w);                                          // 윗면 아래 음영
  const ih = icon.length, iw = icon[0].length;
  const ox = Math.floor((n - iw) / 2), oy = o + 1 + Math.floor((faceH - ih) / 2);
  icon.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') box(ox + x, oy + y, 1, 1, PAL[ch]); }));
  return c.toDataURL();
}

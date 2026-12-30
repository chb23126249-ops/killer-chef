// 갈림길 지도: 10칸(열) × 2~3줄. 앞 칸은 항상 다음 칸으로 이어지고 길은 서로 엇갈리지 않음
// 열마다 나올 칸. 2줄인 열은 뒤의 하나를 뺌. 마지막 전 열이 전부 전투인 건 보스 전 2연속 공격 연습(1-9) 때문
const MAP_COLS = [ // fire = 모닥불(요리·제작), rest = 휴식(회복)
  ['fight', 'fight', 'fight'],
  ['fight', 'event', 'fight'],
  ['fight', 'event', 'fight'],
  ['fight', 'fire', 'fight'],
  ['elite', 'shop', 'elite'],
  ['fight', 'rest', 'fight'],
  ['fight', 'event', 'elite'],
  ['rest', 'fire', 'fight'],
  ['fight', 'fight', 'fight'],
  ['boss'],
];
const MAP_KINDS = ['bear', 'boar', 'chicken', 'crab'];
function makeMap(rnd = Math.random) { // [열][줄] = { col, row, type, kind, next: [다음 열의 줄 번호] }
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const map = MAP_COLS.map((types, col) => {
    const n = types.length === 1 ? 1 : 2 + Math.floor(rnd() * 2), kinds = shuffle(MAP_KINDS); // 같은 열의 몬스터는 서로 다르게
    return shuffle(types.slice(0, n)).map((type, row) => ({ col, row, type, next: [],
      kind: { fight: kinds[row], event: kinds[row], elite: 'truffle', boss: 'bull' }[type] })); // event = 매복당했을 때 나올 몬스터
  });
  for (let c = 0; c + 1 < map.length; c++) { // 위에서부터 한 줄씩 내려가며 이으면 빠지는 칸도, 엇갈리는 길도 없음
    const a = map[c], b = map[c + 1];
    for (let i = 0, j = 0; ;) {
      a[i].next.push(j);
      if (i === a.length - 1 && j === b.length - 1) break;
      const r = rnd();
      if (j === b.length - 1 || (i < a.length - 1 && r < 0.3)) i++;
      else if (i === a.length - 1 || r < 0.7) j++;
      else { i++; j++; }
    }
  }
  return map;
}

if (typeof module !== 'undefined') module.exports = { makeMap, MAP_COLS };

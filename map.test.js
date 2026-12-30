// 실행: node map.test.js
const assert = require('node:assert');
const { makeMap } = require('./map.js');
for (let t = 0; t < 5000; t++) {
  const m = makeMap();
  assert.equal(m.length, 10); assert.equal(m[9].length, 1); assert.equal(m[9][0].type, 'boss');
  assert(m[0].every(n => n.type === 'fight'));
  assert(m[8].every(n => n.type === 'fight'), '보스 전 연습 칸은 전부 전투');
  for (const t of ['rest', 'fire']) assert(m[7].some(n => n.type === t), '보스 전 휴식과 모닥불');
  assert(m[4].some(n => n.type === 'shop'));
  for (let c = 0; c < 9; c++) {
    assert(m[c].length === 2 || m[c].length === 3);
    const kinds = m[c].filter(n => n.type === 'fight').map(n => n.kind);
    assert.equal(new Set(kinds).size, kinds.length, '갈림길끼리 다른 몬스터');
    assert(m[c].every(n => n.next.length), '막다른 길 없음');
    const to = m[c].flatMap(n => n.next);
    assert.deepEqual([...new Set(to)].sort(), m[c + 1].map((_, i) => i), '못 가는 칸 없음');
    assert(to.every((v, i) => !i || v >= to[i - 1]), '길이 엇갈리지 않음');
  }
}
console.log('map ok');

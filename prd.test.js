// node prd.test.js
const assert = require('assert');
const { makePRD } = require('./prd.js');
const roll = makePRD(0.08474);
let hits = 0, streak = 0, maxStreak = 0;
for (let i = 0; i < 200000; i++) {
  if (roll()) { hits++; streak = 0; } else { maxStreak = Math.max(maxStreak, ++streak); }
}
const rate = hits / 200000;
assert(Math.abs(rate - 0.25) < 0.01, `rate ${rate}`);
assert(maxStreak < 12, `max miss streak ${maxStreak}`); // 1/C ≈ 11.8 이후엔 무조건 터짐
console.log('ok', rate.toFixed(3), 'max miss streak', maxStreak);

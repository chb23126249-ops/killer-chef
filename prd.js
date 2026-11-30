// 의사 랜덤(PRD) 치명타: 실패할 때마다 확률이 C씩 올라가고, 터지면 초기화. C=0.08474 → 평균 약 25%
function makePRD(C) {
  let n = 1;
  return function roll(rand = Math.random) {
    if (rand() < C * n) { n = 1; return true; }
    n++;
    return false;
  };
}
if (typeof module !== 'undefined') module.exports = { makePRD };

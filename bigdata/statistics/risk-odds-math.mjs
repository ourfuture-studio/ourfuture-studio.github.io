/** Sample risks and sample odds ratio for rows A,B and columns event,non-event. */
export const PRESETS = Object.freeze({
  low: Object.freeze([12, 48, 6, 54]),
  high: Object.freeze([36, 24, 18, 42]),
  same: Object.freeze([12, 48, 12, 48]),
});
function ratio(numerator, denominator) {
  return {numerator, denominator,
    state: denominator === 0 ? (numerator === 0 ? 'undefined' : 'infinite') : 'finite',
    value: denominator === 0 ? null : numerator / denominator};
}
export function compareCounts(counts) {
  if (!Array.isArray(counts) || counts.length !== 4 ||
      counts.some(n => !Number.isSafeInteger(n) || n < 0 || n > 100000)) {
    return {valid: false, message: '각 칸에 0~100,000 사이의 정수를 입력하세요.'};
  }
  const [a,b,c,d] = counts;
  if (a+b === 0 || c+d === 0) return {valid:false, message:'각 집단의 전체 수는 1 이상이어야 합니다.'};
  const pA = a/(a+b), pB = c/(c+d);
  return {valid:true, counts:[...counts], totalA:a+b, totalB:c+d, pA, pB,
    oddsA:ratio(a,b), oddsB:ratio(c,d), rr:ratio(a*(c+d),c*(a+b)),
    or:ratio(a*d,b*c), difference:pA-pB};
}

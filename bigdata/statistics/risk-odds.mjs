import {PRESETS, compareCounts} from './risk-odds-math.mjs?v=3475dc6315f5';
const root = document.querySelector('[data-risk-lab]');
if (root) {
  const inputs = [...root.querySelectorAll('[data-count]')];
  const results = root.querySelector('[data-results]');
  const error = root.querySelector('[data-error]');
  const number = n => new Intl.NumberFormat('ko-KR',{maximumFractionDigits:4}).format(n);
  const ratioText = r => r.state === 'undefined' ? '정의되지 않음' : r.state === 'infinite' ? '∞' : number(r.value);
  const set = (name,value) => { root.querySelector(`[data-value="${name}"]`).textContent = value; };
  let revealed = false;
  function update() {
    const counts = inputs.map(input => input.value.trim() === '' ? NaN : Number(input.value));
    const value = compareCounts(counts);
    error.textContent = value.valid ? '' : counts.some(n=>!Number.isSafeInteger(n)||n<0||n>100000)
      ? '각 칸에 0~100,000 사이의 정수를 입력하세요. 빈칸은 0으로 처리하지 않습니다.'
      : 'A와 B의 전체 수는 각각 1 이상이어야 합니다.';
    inputs.forEach(input => input.setAttribute('aria-invalid',String(!value.valid)));
    results.hidden = !revealed || !value.valid;
    if (!value.valid) { set('total-a','—'); set('total-b','—'); return; }
    const [a,b,c,d] = counts;
    set('total-a',number(value.totalA)); set('total-b',number(value.totalB));
    if (!revealed) return;
    set('risk-a',`${number(value.pA*100)}%`); set('risk-b',`${number(value.pB*100)}%`);
    set('rr',ratioText(value.rr)); set('or',ratioText(value.or));
    set('difference',`${number(value.difference*100)}%p`);
    set('rr-work',`(${a}/${value.totalA}) ÷ (${c}/${value.totalB}) = ${ratioText(value.rr)}`);
    set('or-work',`(${a} × ${d}) ÷ (${b} × ${c}) = ${ratioText(value.or)}`);
    set('odds-work',`A: ${a}/${b} = ${ratioText(value.oddsA)} · B: ${c}/${d} = ${ratioText(value.oddsB)}`);
    root.querySelector('[data-bar="a"]').style.width = `${value.pA*100}%`;
    root.querySelector('[data-bar="b"]').style.width = `${value.pB*100}%`;
    const exceptional = value.rr.state !== 'finite' || value.or.state !== 'finite';
    set('interpretation',exceptional
      ? '0으로 나눈 양수는 이 표의 확장 비율에서 ∞로, 0/0은 정의되지 않음으로 표시했습니다. 빈 칸에 임의의 보정값을 더하지 않습니다.'
      : `A의 사건 비율은 B의 ${number(value.rr.value)}배, 사건 대 비사건의 비는 B의 ${number(value.or.value)}배입니다. 위험차는 ${number(value.difference*100)}%p입니다. 서로 다른 세 양입니다.`);
  }
  root.querySelector('[data-reveal]').addEventListener('click',()=>{revealed=true;update();});
  inputs.forEach(input=>input.addEventListener('input',()=>{
    root.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed','false'));
    update();
  }));
  root.querySelectorAll('[data-preset]').forEach(button=>button.addEventListener('click',()=>{
    inputs.forEach((input,i)=>{input.value=PRESETS[button.dataset.preset][i];});
    root.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    update();
  }));
  root.querySelector('[data-swap]').addEventListener('click',()=>{
    const values=inputs.map(input=>input.value);
    [values[2],values[3],values[0],values[1]].forEach((value,i)=>{inputs[i].value=value;});
    root.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed','false'));
    update();
  });
  update();
}

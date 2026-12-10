/* Executed, authored candidate programs. No Gemini call, arbitrary code evaluation or timing benchmark. */
(function(){
 'use strict';
 const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 const candidates=freeze([
  {id:'seed',label:'기준 · x를 네 개 이어 곱하기',code:['a = x * x','b = a * x','return b * x'],description:'같은 x를 네 번 곱해 x⁴를 계산한다. 곱셈은 세 번 실행한다.',expectedMultiplications:3,program:[{id:'a',op:'mul',inputs:['x','x']},{id:'b',op:'mul',inputs:['a','x']},{id:'out',op:'mul',inputs:['b','x']}]},
  {id:'reuse',label:'후보 · 중간 계산을 다시 쓰기',code:['a = x * x','return a * a'],description:'x²를 한 번 계산하고 그 결과를 다시 제곱한다. 곱셈 두 번으로 x⁴를 계산한다.',expectedMultiplications:2,program:[{id:'a',op:'mul',inputs:['x','x']},{id:'out',op:'mul',inputs:['a','a']}]},
  {id:'square',label:'후보 · 빠르지만 x²만 계산하기',code:['return x * x'],description:'곱셈은 한 번이지만 계산 대상이 x⁴에서 x²로 바뀌었다. x가 0이나 1이면 이 차이를 발견하지 못한다.',expectedMultiplications:1,program:[{id:'out',op:'mul',inputs:['x','x']}]}
 ]);
 const suites=freeze([{id:'broad',label:'여러 값 검사 · −2, −1, 0, 1, 2',inputs:[-2,-1,0,1,2]},{id:'weak',label:'0과 1만 검사',inputs:[0,1]}]);
 const candidate=id=>{const c=candidates.find(x=>x.id===id);if(!c)throw new RangeError('Unknown authored program: '+id);return c;};
 const suite=id=>{const s=suites.find(x=>x.id===id);if(!s)throw new RangeError('Unknown test suite: '+id);return s;};
 function execute(candidateId,input){
  const c=candidate(candidateId);if(!Number.isInteger(input)||Math.abs(input)>1000)throw new RangeError('Use a finite integer input with magnitude <=1000.');
  const values=new Map([['x',input]]),trace=[];let multiplications=0;
  for(const step of c.program){
   const operands=step.inputs.map(id=>{if(!values.has(id))throw new Error('Undefined intermediate value.');return values.get(id);});
   const value=operands[0]*operands[1];values.set(step.id,value);multiplications++;
   trace.push({id:step.id,op:step.op,inputs:step.inputs.slice(),operands,value});
  }
  return {input,expected:input**4,actual:values.get('out'),multiplications,passed:values.get('out')===input**4,trace};
 }
 function evaluate(candidateId,suiteId='broad'){
  const s=suite(suiteId),rows=s.inputs.map(x=>execute(candidateId,x)),passed=rows.every(r=>r.passed),cost=rows[0].multiplications;
  return {candidateId,suiteId,rows,passed,cost,score:passed?1/cost:null,counterexample:execute(candidateId,2)};
 }
 function compare({beforeId='seed',afterId='reuse',suiteId='broad'}={}){
  const before=evaluate(beforeId,suiteId),after=evaluate(afterId,suiteId);
  return {before,after,deltaCost:after.cost-before.cost,relativeReduction:(before.cost-after.cost)/before.cost,validImprovement:before.passed&&after.passed&&after.cost<before.cost};
 }
 function runRound({history=[],candidateId,suiteId='broad'}={}){
  if(!Array.isArray(history)||history.length>=24)throw new RangeError('At most24 authored evaluations per comparison.');
  const prior=history.map(row=>{if(row?.suiteId!==suiteId)throw new RangeError('Reset the comparison after changing tests.');return evaluate(row.candidateId,suiteId);});
  const initial=evaluate('seed',suiteId),collect=rows=>{const db=new Map([['seed',initial]]);for(const row of rows)if(row.passed)db.set(row.candidateId,row);return [...db.values()];};
  const best=rows=>rows.reduce((a,b)=>b.cost<a.cost?b:a),previousBest=best(collect(prior));
  const latest=evaluate(candidateId,suiteId),nextHistory=[...prior,latest],database=collect(nextHistory);
  return {history:nextHistory,database,best:best(database),latest,previousBest};
 }
 window.AtlasAlphaEvolveCore=Object.freeze({candidates,suites,execute,evaluate,compare,runRound,maxRounds:24});
})();

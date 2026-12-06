/* Counts explicit authored sentence frames only. No corpus frequency or semantic similarity estimator. */
(function(root){
  'use strict';
  const hasText=x=>typeof x==='string'&&x.trim().length>0;
  function validatePair(pair){
    if(!pair||!hasText(pair.id)||!Array.isArray(pair.words)||pair.words.length!==2||!pair.words.every(hasText)||!Array.isArray(pair.rows)||!pair.rows.length||pair.rows.length>30)throw new TypeError('A pair needs two words and one to thirty authored frames.');
    const ids=new Set();
    for(const row of pair.rows){
      if(!row||!hasText(row.id)||ids.has(row.id)||!hasText(row.label)||!['common','distinctive'].includes(row.group)||!Array.isArray(row.sentences)||row.sentences.length!==2||!row.sentences.every(x=>x===null||hasText(x))||row.sentences.every(x=>x===null))throw new TypeError('Frames need unique ids, a known group and at least one authored sentence.');
      ids.add(row.id);
    }
    return pair;
  }
  function observe(pair,scope){
    validatePair(pair);
    if(!['common','distinctive','all'].includes(scope))throw new RangeError('Unknown environment scope.');
    const rows=pair.rows.filter(row=>scope==='all'||row.group===scope).map(row=>({...row,sentences:row.sentences.slice(),present:row.sentences.map(Boolean)}));
    const shared=rows.filter(row=>row.present[0]&&row.present[1]),leftOnly=rows.filter(row=>row.present[0]&&!row.present[1]),rightOnly=rows.filter(row=>!row.present[0]&&row.present[1]);
    return{pairId:pair.id,scope,words:pair.words.slice(),rows,sharedIds:shared.map(x=>x.id),leftOnlyIds:leftOnly.map(x=>x.id),rightOnlyIds:rightOnly.map(x=>x.id),counts:{frames:rows.length,shared:shared.length,leftOnly:leftOnly.length,rightOnly:rightOnly.length}};
  }
  function inspect(observation,frameId){
    const row=observation.rows.find(x=>x.id===frameId);
    if(!row)throw new RangeError('The selected frame must be visible in the current scope.');
    const kind=row.present.every(Boolean)?'shared':row.present[0]?'left-only':'right-only';
    return{id:row.id,label:row.label,sentences:row.sentences.slice(),kind,observation:kind==='shared'?'선택한 문장틀에 두 말의 예문이 모두 있다.':'선택한 문장틀에는 '+observation.words[kind==='left-only'?0:1]+'의 예문만 있다.',inference:kind==='shared'?'이 환경에서 함께 쓰인다는 관찰이다. 뜻이 같다는 판정은 아니다.':'이번 예문 묶음에서 보이는 차이다. 다른 말이 이 환경에 절대 올 수 없다는 뜻은 아니다.'};
  }
  function change(before,after){
    if(before.pairId!==after.pairId)throw new RangeError('Compare scopes of the same word pair.');
    return{frames:after.counts.frames-before.counts.frames,shared:after.counts.shared-before.counts.shared,leftOnly:after.counts.leftOnly-before.counts.leftOnly,rightOnly:after.counts.rightOnly-before.counts.rightOnly};
  }
  const api=Object.freeze({validatePair,observe,inspect,change});
  root.AtlasDistributionalEnvironments=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

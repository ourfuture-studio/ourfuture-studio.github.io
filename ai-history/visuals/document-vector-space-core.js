/* Exact TF/cosine calculations for the independently authored Korean documents. */
(function (root) {
  'use strict';
  const terms = Object.freeze(['로봇', '검색']);
  const documents = Object.freeze([
    {id:'a',label:'A · 물류 현장',text:'로봇 이동 기록. 로봇 점검 안내. 로봇 위치 검색.'},
    {id:'b',label:'B · 자료 찾기',text:'검색 결과 안내. 검색 순위 비교. 로봇 문서 검색.'},
    {id:'c',label:'C · 로봇 자료',text:'로봇 자료 검색. 로봇 이력 검색.'}
  ].map(d => Object.freeze({...d})));
  function vector(v) {
    if (!Array.isArray(v) || !v.length || v.some(x => !Number.isFinite(x))) throw new TypeError('A finite nonempty vector is required.');
    return v;
  }
  function tf(text) {
    const tokens=String(text).replace(/[.,:!?]/g,'').split(/\s+/);
    return terms.map(term => tokens.filter(token => token===term).length);
  }
  function dot(a,b) { vector(a); vector(b); if(a.length!==b.length)throw new RangeError('Vector dimensions must agree.'); return a.reduce((sum,x,i)=>sum+x*b[i],0); }
  function norm(a) { return Math.hypot(...vector(a)); }
  function compare(a,b) {
    const inner=dot(a,b),aNorm=norm(a),bNorm=norm(b),denominator=aNorm*bNorm;
    const cosine=denominator===0?null:Math.max(-1,Math.min(1,inner/denominator));
    return {dot:inner,documentNorm:aNorm,queryNorm:bNorm,denominator,cosine,angle:cosine===null?null:Math.acos(cosine)*180/Math.PI};
  }
  function evaluate(query=[1,1],scaleA=1) {
    vector(query); if(query.length!==2 || query.some(x=>x<0))throw new RangeError('Two nonnegative query weights are required.');
    if(!Number.isFinite(scaleA)||scaleA<=0)throw new RangeError('A positive document multiplier is required.');
    const rows=documents.map(d=>{const base=tf(d.text),v=base.map(x=>x*(d.id==='a'?scaleA:1)); return {...d,base,vector:v,...compare(v,query)};});
    for(const row of rows)row.rank=row.cosine===null?null:1+rows.filter(other=>other.cosine!==null && other.cosine>row.cosine+1e-12).length;
    return {query:[...query],scaleA,rows,ordered:[...rows].sort((a,b)=>(b.cosine??-Infinity)-(a.cosine??-Infinity)||a.id.localeCompare(b.id))};
  }
  const api=Object.freeze({terms,documents,tf,dot,norm,compare,evaluate});
  root.AtlasDocumentVectorSpaceCore=api;
  if(typeof module!=='undefined' && module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

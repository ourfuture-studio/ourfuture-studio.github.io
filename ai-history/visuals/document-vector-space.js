/* All displayed scores derive from document-vector-space-core.js. */
(function(){
  'use strict';
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const svgEl=(tag,attrs={},text)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;return n;};
  const fmt=v=>v===null?'미정의':Number(v).toFixed(3);
  const coord=v=>'('+v.join(', ')+')';
  const btn=(label,fn)=>{const b=el('button','',label);b.type='button';b.addEventListener('click',fn);return b;};
  const presets=[{label:'로봇 + 검색',value:[1,1]},{label:'로봇 3 · 검색 1',value:[3,1]},{label:'로봇 1 · 검색 3',value:[1,3]},{label:'둘 다 0 · 비교할 용어 없음',value:[0,0]}];
  function mount(host,visual={}){
    const core=window.AtlasDocumentVectorSpaceCore;
    if(!core)throw new Error('Load document-vector-space-core.js before the visual.');
    const root=el('div','vsm-lab');let query=[1,1],scaleA=1,selected='a',stage=0;
    const baseline=core.evaluate([1,1],1),stages=visual.stages||[
      {label:'01 용어를 좌표로',text:'같은 용어의 순서로 문서와 질문을 적는다.'},
      {label:'02 내적·길이·각도',text:'선택한 문서의 좌표가 계산으로 이어지는 경로를 읽는다.'},
      {label:'03 순위와 한계',text:'질문·문서 길이를 바꾸고 계산 결과를 해석한다.'}
    ];
    const nav=el('nav','vsm-nav');nav.setAttribute('aria-label','벡터 공간 모델 살펴보기');
    const stageText=el('p','vsm-stage-copy'),intro=el('p','vsm-scope','직접 작성한 문서 3개 · 본문의 “로봇”, “검색”만 세었습니다. 좌표의 순서는 (로봇, 검색)입니다.');
    const controls=el('section','vsm-controls');controls.append(el('h4','','검색에서 “로봇”과 “검색”을 얼마나 중요하게 볼까요?'));
    const presetBox=el('div','vsm-presets'),presetButtons=[];
    presets.forEach((preset,i)=>{const b=btn(preset.label,()=>{query=[...preset.value];syncControls();update(true);});b.dataset.vsmPreset=String(i);presetBox.append(b);presetButtons.push(b);});
    const sliders=el('div','vsm-sliders'),sliderInputs=[];
    core.terms.forEach((term,i)=>{
      const label=el('label','vsm-slider'),caption=el('span'),output=el('output','',String(query[i])),input=el('input');
      input.type='range';input.min='0';input.max='4';input.step='1';input.value=String(query[i]);input.dataset.vsmWeight=String(i);
      caption.append(el('span','',term+' 단어의 중요도(가중치)'),output);input.setAttribute('aria-label',term+' 단어의 중요도(가중치)');
      input.addEventListener('input',()=>{query[i]=Number(input.value);output.value=input.value;output.textContent=input.value;update(true);});
      label.append(caption,input);sliders.append(label);sliderInputs.push({input,output});
    });
    const repeat=el('label','vsm-repeat'),check=el('input');check.type='checkbox';check.dataset.vsmControl='repeat-a';
    check.addEventListener('change',()=>{scaleA=check.checked?2:1;update(true);});
    repeat.append(check,el('span','','문서 A의 본문 전체를 두 번 반복하기 · 두 좌표 ×2'));
    const reset=btn('처음 값으로',()=>{query=[1,1];scaleA=1;selected='a';syncControls();update(true);});reset.className='vsm-reset';reset.dataset.vsmControl='reset';
    controls.append(presetBox,sliders,repeat,reset);
    const documents=el('section','vsm-documents'),documentCards=el('div','vsm-document-grid');documents.append(el('h4','','어떤 단어를 세었나요?'),el('p','','문서 제목은 세지 않습니다. 본문에서 “로봇”과 “검색”이 나온 횟수만 세어 (로봇, 검색) 순서의 숫자로 적습니다.'),documentCards);
    const docButtons=[];
    core.documents.forEach(d=>{
      const card=btn('',()=>{selected=d.id;update(true);});card.className='vsm-document';card.dataset.vsmDocument=d.id;
      card.append(el('strong','',d.label),el('span','vsm-document-text',d.text));
      const counts=el('span','vsm-counts');card.append(counts);documentCards.append(card);docButtons.push({button:card,counts,id:d.id});
    });
    const comparison=el('section','vsm-comparison');comparison.append(el('h4','','질문과 문서의 위치·점수를 변경 전후로 비교하기'));
    const plots=el('div','vsm-plots'),beforePlot=el('div'),afterPlot=el('div');plots.append(beforePlot,afterPlot);comparison.append(plots);
    const legend=el('div','vsm-legend');for(const [key,label]of[['a','문서 A'],['b','문서 B'],['c','문서 C'],['q','질의 Q']]){const item=el('span','vsm-key vsm-key-'+key,label);legend.append(item);}comparison.append(legend);
    const calculations=el('section','vsm-calculations');calculations.append(el('h4','','선택한 문서의 코사인 점수는 어떻게 계산할까?'),el('p','','위 문서를 누르면 같은 문서의 변경 전후 계산을 비교합니다. 0.001 단위로 표시하며 순위는 반올림 전 값으로 계산합니다.'));
    const calcGrid=el('div','vsm-calc-grid'),beforeCalc=el('div'),afterCalc=el('div');calcGrid.append(beforeCalc,afterCalc);calculations.append(calcGrid);
    const ranking=el('section','vsm-ranking');ranking.append(el('h4','','코사인으로 정렬한 검색 순위'));
    const rankTable=el('div','vsm-rank-table'),meaning=el('div','vsm-meaning');ranking.append(rankTable,meaning);
    const limits=el('details','vsm-limits');limits.append(el('summary','','단어 횟수가 같아도 어순과 뜻은 다를 수 있습니다'));
    const orderA='로봇 검색',orderB='검색 로봇';
    limits.append(el('p','',`“${orderA}”와 “${orderB}”은 모두 ${coord(core.tf(orderA))}입니다. 단어를 세기만 하면 순서가 사라집니다. 부정·관계·선택하지 않은 용어도 이 좌표만으로 읽을 수 없습니다.`),el('p','','이 실습의 코사인이 높으면 문서에서 센 두 용어의 비율이 검색 질문의 비율과 비슷하다는 뜻입니다. 문서가 실제로 필요한 내용을 담았는지는 따로 읽어 판단해야 합니다.'));
    const source=el('p','vsm-source'),link=el('a','','Salton·Wong·Yang (1975) §1·Fig.1 원문 ↗');link.href='https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf#page=2';link.target='_blank';link.rel='noopener noreferrer';source.append(link,document.createTextNode(' · 원문의 3차원 벡터 발상을 두 용어로 다시 그렸습니다. 원문 도판·실험 결과를 복제한 그림이 아닙니다. TF는 §2(PDF p.3).'));
    const live=el('p','vsm-live');live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');
    root.append(nav,stageText,intro,controls,documents,comparison,calculations,ranking,limits,source,live);host.append(root);
    const stageButtons=stages.map((item,i)=>{const b=btn(item.label,()=>{stage=i;setStage();});b.dataset.vsmStage=String(i);nav.append(b);return b;});
    function setStage(){stageButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===stage)));stageText.textContent=stages[stage].text;[documents,calculations,ranking].forEach((p,i)=>p.classList.toggle('is-current',i===stage));root.dataset.vsmStage=String(stage);}
    function syncControls(){sliderInputs.forEach(({input,output},i)=>{input.value=String(query[i]);output.value=input.value;output.textContent=input.value;});check.checked=scaleA===2;}
    function drawPlot(holder,state,label){
      holder.replaceChildren(el('h5','',label+' · Q '+coord(state.query)));
      const g=svgEl('svg',{viewBox:'0 0 360 310',role:'img','aria-label':label+'의 문서와 질의 벡터. 질의 '+coord(state.query)+'. '+state.rows.map(r=>r.label+' '+coord(r.vector)).join(', ')});
      g.append(svgEl('title',{},label+' · x축 로봇, y축 검색의 TF 가중치. 두 그림의 축 범위는 같습니다.'));
      const x=v=>42+v/6*265,y=v=>260-v/6*220;
      for(let v=0;v<=6;v+=2){g.append(svgEl('line',{x1:x(v),x2:x(v),y1:y(0),y2:y(6),class:'vsm-grid'}),svgEl('line',{x1:x(0),x2:x(6),y1:y(v),y2:y(v),class:'vsm-grid'}),svgEl('text',{x:x(v),y:282,'text-anchor':'middle',class:'vsm-tick'},String(v)));if(v)g.append(svgEl('text',{x:28,y:y(v)+5,'text-anchor':'end',class:'vsm-tick'},String(v)));}
      g.append(svgEl('line',{x1:x(0),x2:x(6),y1:y(0),y2:y(0),class:'vsm-axis'}),svgEl('line',{x1:x(0),x2:x(0),y1:y(0),y2:y(6),class:'vsm-axis'}),svgEl('text',{x:308,y:303,'text-anchor':'end',class:'vsm-axis-label'},'로봇 →'),svgEl('text',{x:43,y:22,class:'vsm-axis-label'},'검색 ↑'));
      const vectors=state.rows.map(r=>({key:r.id,v:r.vector,label:r.id.toUpperCase(),dx:r.id==='c'?13:9,dy:r.id==='b'?-10:16}));
      vectors.push({key:'q',v:state.query,label:'Q',dx:-15,dy:-10});
      for(const item of vectors){
        if(item.v.every(v=>v===0)){g.append(svgEl('text',{x:58,y:244,class:'vsm-zero'},'Q = (0, 0) · 방향 없음'));continue;}
        const endX=x(item.v[0]),endY=y(item.v[1]),angle=Math.atan2(endY-y(0),endX-x(0)),size=8;
        g.append(svgEl('line',{x1:x(0),x2:endX,y1:y(0),y2:endY,class:'vsm-vector vsm-vector-'+item.key+(item.key===selected?' is-selected':'')}));
        const a=[endX-size*Math.cos(angle-.48),endY-size*Math.sin(angle-.48)],b=[endX-size*Math.cos(angle+.48),endY-size*Math.sin(angle+.48)];
        g.append(svgEl('polygon',{points:`${endX},${endY} ${a[0]},${a[1]} ${b[0]},${b[1]}`,class:'vsm-arrow vsm-arrow-'+item.key}),svgEl('text',{x:endX+item.dx,y:endY+item.dy,class:'vsm-vector-label vsm-label-'+item.key},item.label));
      }
      holder.append(g,el('p','vsm-plot-note',state.scaleA===2?'문서 A만 두 배 · 모든 축의 범위는 기준과 같음':label.startsWith('기준')?'기준 질의 (1, 1) · 원래 본문':'현재 질의 · 원래 본문'));
    }
    function drawCalculation(holder,state,label){
      const row=state.rows.find(r=>r.id===selected),d=row.vector,q=state.query;
      holder.replaceChildren(el('h5','',label+' · 문서 '+selected.toUpperCase()));
      const dl=el('dl','vsm-calculation');
      const values=[['좌표',`d = ${coord(d)}, q = ${coord(q)}`],['① 내적',`${d[0]}×${q[0]} + ${d[1]}×${q[1]} = ${row.dot}`],['② 문서 길이',`√(${d[0]}² + ${d[1]}²) = ${fmt(row.documentNorm)}`],['③ 질의 길이',`√(${q[0]}² + ${q[1]}²) = ${fmt(row.queryNorm)}`],['④ 코사인',row.cosine===null?'분모 = 0 → 미정의':`${row.dot} ÷ (${fmt(row.documentNorm)} × ${fmt(row.queryNorm)}) = ${fmt(row.cosine)}`],['각도 · 순위',row.cosine===null?'방향과 검색 순위를 정하지 않음':`${row.angle.toFixed(1)}° · ${row.rank}위`]];
      for(const [key,value]of values)dl.append(el('dt','',key),el('dd','',value));holder.append(dl);
    }
    function drawRanking(state){
      const t=el('table'),caption=el('caption','','기준과 변경 후의 좌표, 코사인, 순위. 같은 점수는 공동 순위입니다.'),head=el('thead'),hr=el('tr');
      for(const label of ['문서','기준 → 변경 좌표','코사인','순위']){const th=el('th','',label);th.scope='col';hr.append(th);}head.append(hr);const body=el('tbody');
      state.ordered.forEach(r=>{const base=baseline.rows.find(b=>b.id===r.id),tr=el('tr');if(r.id===selected)tr.className='is-selected';const name=el('th','',r.id.toUpperCase());name.scope='row';tr.append(name,el('td','',coord(base.vector)+' → '+coord(r.vector)),el('td','',fmt(base.cosine)+' → '+fmt(r.cosine)),el('td','',base.rank+' → '+(r.rank===null?'—':r.rank)));body.append(tr);});t.append(caption,head,body);rankTable.replaceChildren(t);
    }
    function update(announce){
      const state=core.evaluate(query,scaleA);
      presetButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(presets[i].value.every((v,j)=>v===query[j]))));
      for(const {button,counts,id}of docButtons){const row=state.rows.find(r=>r.id===id);button.setAttribute('aria-pressed',String(id===selected));counts.textContent=`TF: 로봇 ${row.vector[0]} · 검색 ${row.vector[1]} → ${coord(row.vector)}`;if(id==='a'&&scaleA===2)counts.textContent+=' · 본문 2회';}
      drawPlot(beforePlot,baseline,'기준');drawPlot(afterPlot,state,'변경 후');drawCalculation(beforeCalc,baseline,'기준');drawCalculation(afterCalc,state,'변경 후');drawRanking(state);
      const top=state.ordered.filter(r=>r.rank===1).map(r=>r.id.toUpperCase()).join('·');
      let explanation;
      if(query.every(v=>v===0))explanation='질의에 두 용어가 모두 없습니다. 내적은 0이지만 코사인은 0이 아니라 미정의입니다. 질의의 길이가 0이므로 비교할 방향이 없어 순위를 표시하지 않습니다.';
      else if(query[0]===query[1])explanation=`질문은 “로봇”과 “검색”을 똑같이 중요하게 봅니다. C에도 두 용어가 각각 2번 나와 비율이 같으므로 코사인 1로 1위입니다. A의 (3, 1)과 B의 (1, 3)은 두 가중치 차이가 서로 반대여서 점수가 같고 공동 2위입니다. 질문의 두 값을 함께 같은 배수로 늘려도 순위는 같습니다.`;
      else explanation=`현재 1위는 ${top}입니다. 질의에서 “${query[0]>query[1]?'로봇':'검색'}”의 가중치가 더 큽니다. 1위 문서는 두 용어의 비율이 현재 질문에 가장 가깝습니다. 문서에서 센 두 단어의 횟수를 단순히 더해 순위를 정하는 것은 아닙니다. 점수는 이 두 용어를 사용한 비율의 비교값이며, 실제로 유용한 문서일 확률은 아닙니다.`;
      const a=state.rows.find(r=>r.id==='a'),aUnscaled=core.compare(a.base,query);
      meaning.replaceChildren(el('strong','','결과를 이렇게 읽습니다'),el('p','',explanation));
      if(scaleA===2)meaning.append(el('p','vsm-length-proof',query.every(v=>v===0)?'A의 길이를 두 배로 늘려도 길이 0인 질의의 코사인을 정의할 수 없습니다.':`같은 현재 질의에서 A의 본문 반복 전후: 내적 ${aUnscaled.dot} → ${a.dot}, 문서 길이 ${fmt(aUnscaled.documentNorm)} → ${fmt(a.documentNorm)}, 코사인 ${fmt(aUnscaled.cosine)} → ${fmt(a.cosine)}. A의 “로봇:검색” 비율이 같아 코사인과 순위가 그대로입니다. 계산에서는 분자와 분모가 함께 두 배가 됩니다.`));
      root.dataset.vsmQuery=query.join(',');root.dataset.vsmScale=String(scaleA);root.dataset.vsmSelected=selected;
      root.dataset.vsmResults=JSON.stringify(state.rows.map(r=>({id:r.id,vector:r.vector,dot:r.dot,norm:r.documentNorm,cosine:r.cosine,rank:r.rank})));
      if(announce)live.textContent=`질의 ${coord(query)}. ${query.every(v=>v===0)?'코사인과 순위 미정의.':'현재 1위 '+top+'.'} 문서 A 본문 ${scaleA}회. 선택 문서 ${selected.toUpperCase()}.`;
    }
    setStage();syncControls();update(false);
    return()=>root.remove();
  }
  window.AtlasVisuals.register('document-vector-space',{mount});
})();

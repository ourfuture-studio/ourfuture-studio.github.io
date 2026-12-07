/* Authored Korean sentence frames reveal observations, not learned meanings. */
(function(){
  'use strict';
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const sv=(tag,attrs,text)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs||{}))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;};
  window.AtlasVisuals.register('distributional-environments',{mount(host,visual){
    const core=window.AtlasDistributionalEnvironments;
    if(!core||!visual?.example?.pairs?.length||!visual.stages?.length)throw new Error('Distributional environments requires its core, examples and stages.');
    const config=visual.example;config.pairs.forEach(core.validatePair);
    const root=el('div','distributional-environments'),off=[],frameOff=[],nav=el('div','de-nav'),lead=el('p','de-lead'),pairBar=el('div','de-controls'),scopeBar=el('div','de-controls'),frameBar=el('div','de-frame-controls'),comparison=el('section','de-comparison'),body=el('section','de-body'),live=el('p','de-live');
    let stage=visual.stages[0].id,pairId=config.initialPair||config.pairs[0].id,scope=config.initialScope||'common',focusId=null,disposed=false,baseline=null,changed=false;
    const pair=()=>config.pairs.find(p=>p.id===pairId),scopeLabel=id=>config.scopes.find(s=>s.id===id)?.label||id;
    const listen=(n,type,fn,temp=false)=>{n.addEventListener(type,fn);(temp==='frame'?frameOff:off).push(()=>n.removeEventListener(type,fn));};
    const button=(label,parent,fn,temp=false)=>{const n=el('button','',label);n.type='button';listen(n,'click',fn,temp);parent.append(n);return n;};
    const group=(n,label)=>{n.setAttribute('role','group');n.setAttribute('aria-label',label);};
    group(nav,'분포 가설을 읽는 세 단계');group(pairBar,'비교할 두 말');group(scopeBar,'관찰할 등장 환경의 범위');group(frameBar,'자세히 대조할 문장틀');
    live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');
    for(const s of visual.stages){const b=button(s.label,nav,()=>{stage=s.id;render();});b.dataset.stage=s.id;}
    for(const p of config.pairs){const b=button(p.label,pairBar,()=>{pairId=p.id;scope='common';baseline=core.observe(pair(),'common');focusId=null;changed=false;render(true);});b.dataset.pair=p.id;}
    for(const s of config.scopes){const b=button(s.label,scopeBar,()=>{if(scope!==s.id){baseline=core.observe(pair(),scope);scope=s.id;changed=true;focusId=null;}render(true);});b.dataset.scope=s.id;}
    const guide=el('div','de-guide');guide.append(el('strong','','직접 해보기'),el('p','','① 비교할 두 단어를 고릅니다. ② 공통 문장틀·한쪽 예문만 있는 틀 중 볼 것을 고릅니다. ③ 문장 하나를 눌러 두 단어를 바꿔 넣은 예문을 비교합니다.'));
    const fields=el('section','de-fields');fields.append(el('h4','','비교할 말'),pairBar,el('h4','','어떤 예문을 함께 볼까요?'),scopeBar,el('p','de-note',config.scope),el('h4','','문장 하나를 골라 비교하기'),frameBar);
    const evidence=el('details','de-evidence');evidence.append(el('summary','','원문의 논의와 이 도식의 관계'),el('p','',visual.scope));
    const a=el('a','de-source',visual.source.title+' ↗');a.href=visual.source.url;a.target='_blank';a.rel='noopener noreferrer';evidence.append(a,el('p','de-note','§2.3에서 oculist·eye-doctor·lawyer의 등장 환경을 비교한다. 아래의 한국어 예문·문장틀 분류·연결 그림은 직접 구성했다. §2.1 pp.151–152의 언어 구조와 의미의 비일대일 관계도 함께 읽는다.'));
    root.append(nav,lead,guide,fields,comparison,body,live,evidence);host.append(root);
    baseline=core.observe(pair(),scope);
    function mark(bar,key,value){for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset[key]===value));}
    function sentence(text,word){
      const n=el('p','de-sentence');if(text===null){n.classList.add('de-absent');n.textContent='이번 예문 묶음에 없음';return n;}
      const variant=text.includes(word)?word:word==='크다'&&text.includes('커서')?'커서':word==='작다'&&text.includes('작아서')?'작아서':null;
      if(!variant){n.textContent=text;return n;}const at=text.indexOf(variant);n.append(document.createTextNode(text.slice(0,at)),el('mark','',variant),document.createTextNode(text.slice(at+variant.length)));return n;
    }
    function labelRow(parent,text,value,cls){const n=el('div',cls||'de-stat');n.append(el('span','',text),el('strong','',String(value)));parent.append(n);}
    function comparePanel(current){
      const delta=core.change(baseline,current),grid=el('div','de-before-after');comparison.replaceChildren(el('h4','','보는 예문을 바꾸기 전과 후'));
      for(const [title,o]of[['변경 전',baseline],['현재',current]]){const panel=el('div','de-snapshot');panel.append(el('h5','',title+' · '+scopeLabel(o.scope)));const stats=el('div','de-stats');labelRow(stats,'살펴본 문장틀',o.counts.frames+'개');labelRow(stats,'두 단어를 각각 넣은 공통 문장틀',o.counts.shared+'개');labelRow(stats,o.words[0]+'만 있는 환경',o.counts.leftOnly+'개');labelRow(stats,o.words[1]+'만 있는 환경',o.counts.rightOnly+'개');panel.append(stats);grid.append(panel);}comparison.append(grid);
      const diff=el('p','de-change',!changed?'아직 범위를 바꾸지 않았습니다. 위에서 ‘한쪽 예문만 있는 문장틀’ 또는 ‘모든 예문 함께 보기’를 선택해 보세요.':'직전 범위보다 공통 환경 '+signed(delta.shared)+'개 · '+current.words[0]+'만 '+signed(delta.leftOnly)+'개 · '+current.words[1]+'만 '+signed(delta.rightOnly)+'개.');comparison.append(diff,el('p','de-note','수는 직접 구성한 예문에 포함된 문장틀 수다. 실제 언어의 빈도·유사도 점수·확률을 뜻하지 않는다.'));
    }
    const signed=n=>n>0?'+'+n:String(n);
    function focusPanel(current,selected){const n=el('section','de-focus');n.append(el('h4','','선택한 문장틀 · '+selected.label));const two=el('div','de-pair-columns');selected.sentences.forEach((text,i)=>{const item=el('div','de-word-'+i);item.append(el('strong','de-word-label',current.words[i]),sentence(text,current.words[i]));two.append(item);});n.append(two,el('p','de-observation','관찰: '+selected.observation),el('p','de-inference','해석의 범위: '+selected.inference));if(pairId==='opposites')n.append(el('p','de-note','크다·작다는 문장 안에서 커서·작아서로 활용되기도 한다.'));return n;}
    function sentencesView(current,selected){
      body.append(el('h4','','두 단어를 같은 문장틀에 각각 넣어 비교합니다'),el('p','','강조된 단어를 빼고 남은 표현이 여기서 말하는 환경입니다. 두 단어를 넣은 문장을 나란히 읽으며 무엇이 같은지 확인하세요.'));
      const list=el('div','de-sentence-list');for(const row of current.rows){const card=el('article','de-sentence-card'+(row.id===focusId?' is-focused':''));card.append(el('h5','',row.label));const cells=el('div','de-pair-columns');row.sentences.forEach((text,i)=>{const cell=el('div','de-word-'+i);cell.append(el('span','de-word-label',current.words[i]),sentence(text,current.words[i]));cells.append(cell);});card.append(cells);list.append(card);}body.append(list,focusPanel(current,selected));
    }
    function wrappedText(parent,text,x,y){const chunks=[];let line='';for(const ch of Array.from(text)){line+=ch;if(line.length>=17){chunks.push(line);line='';}}if(line)chunks.push(line);const t=sv('text',{x,y:y-(chunks.length>1?8:0),'text-anchor':'middle',class:'de-svg-label'});chunks.slice(0,2).forEach((s,i)=>t.append(sv('tspan',{x,dy:i?21:0},s)));parent.append(t);}
    function environmentSVG(current){
      const height=105+current.rows.length*78,s=sv('svg',{viewBox:'0 0 340 '+height,role:'img','aria-label':current.words.join('와 ')+'의 환경 연결. 선택한 예문 문장틀 '+current.counts.frames+'개 중 공통 '+current.counts.shared+'개. 선의 굵기는 빈도나 의미 거리가 아니다.'});
      current.rows.forEach((row,i)=>{const cy=125+i*78;row.present.forEach((present,j)=>{if(present)s.append(sv('path',{d:'M '+(j?270:70)+' 62 C '+(j?320:20)+' 85 '+(j?325:15)+' '+(cy-25)+' '+(j?303:37)+' '+cy,class:'de-svg-edge de-edge-'+j+(row.id===focusId?' is-focus':'')}));});});
      current.words.forEach((word,i)=>{const x=i?196:8;s.append(sv('rect',{x,y:10,width:136,height:52,rx:10,class:'de-svg-word de-svg-word-'+i}));wrappedText(s,word,x+68,43);});
      current.rows.forEach((row,i)=>{const cy=125+i*78;s.append(sv('rect',{x:36,y:cy-27,width:268,height:55,rx:9,class:'de-svg-frame'+(row.id===focusId?' is-focus':'')}));wrappedText(s,row.label,170,cy+6);});return s;
    }
    function environmentView(current,selected){body.append(el('h4','','공통 문장틀과 한쪽 예문만 있는 문장틀'),el('p','','두 단어에서 선이 모두 이어진 문장틀은 양쪽 예문에 들어 있습니다. 한쪽에서만 선이 이어지면 이번 예문에는 그 단어를 쓴 문장만 있습니다. 선이 없다고 현실에서도 쓸 수 없다는 뜻은 아닙니다.'));const figure=el('figure','de-environment-figure');figure.append(environmentSVG(current),el('figcaption','','Harris의 환경 비교 논의를 바탕으로 직접 재구성한 연결 도식. 색은 두 말을 구별하며 연결은 예문의 포함 여부만 표시한다.'));body.append(figure,focusPanel(current,selected));}
    function interpretationView(current,selected){
      body.append(el('h4','','같은 문장틀에 쓰였다는 관찰로 무엇을 알 수 있을까?'));
      const items=[['지금 관찰한 것',scope==='common'?pair().commonConclusion:pair().distinctConclusion],['이 예문만으로 정할 수 없는 것',selected.inference],['공통점과 차이를 함께 확인하기',pair().interpretation]];
      const flow=el('ol','de-conclusion');for(const [title,text]of items){const li=el('li');li.append(el('h5','',title),el('p','',text));flow.append(li);}body.append(flow,focusPanel(current,selected),el('p','de-boundary','여기서 확인한 것은 직접 고른 문장의 환경이다. 뜻을 완전히 정의하거나, 단어 벡터를 학습하거나, 두 말의 의미 거리를 계산한 결과는 아니다.'));
    }
    function render(rebuildFrames=false){
      if(disposed)return;const current=core.observe(pair(),scope);if(!current.rows.some(x=>x.id===focusId))focusId=current.rows[0]?.id;if(!focusId)throw new Error('The current environment scope has no examples.');const selected=core.inspect(current,focusId);
      if(rebuildFrames||!frameBar.children.length){frameOff.splice(0).forEach(fn=>fn());while(frameBar.firstChild)frameBar.firstChild.remove();for(const row of current.rows){const b=button(row.label,frameBar,()=>{focusId=row.id;render();},'frame');b.dataset.frame=row.id;}}
      mark(nav,'stage',stage);mark(pairBar,'pair',pairId);mark(scopeBar,'scope',scope);mark(frameBar,'frame',focusId);lead.textContent=visual.stages.find(s=>s.id===stage).text;body.replaceChildren();comparePanel(current);
      if(stage==='sentences')sentencesView(current,selected);else if(stage==='environments')environmentView(current,selected);else interpretationView(current,selected);
      Object.assign(root.dataset,{stage,pair:pairId,scope,frame:focusId,shared:String(current.counts.shared),leftOnly:String(current.counts.leftOnly),rightOnly:String(current.counts.rightOnly),focusKind:selected.kind});live.textContent=pair().label+' · '+scopeLabel(scope)+' · 공통 '+current.counts.shared+'개. '+selected.observation+' '+selected.inference;
    }
    render(true);return()=>{if(disposed)return;disposed=true;frameOff.splice(0).forEach(fn=>fn());off.splice(0).forEach(fn=>fn());root.remove();};
  }});
})();

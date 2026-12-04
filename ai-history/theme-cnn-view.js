/* CNN catalogue adapter and architecture drawings. The source records stay separate. */
(function(){
  'use strict';
  const arr=v=>Array.isArray(v)?v:[];
  const colors={input:'#8499ae',conv:'#2c6fb7',pool:'#aebbc9',fc:'#8270a4',branch:'#31949b',dense:'#31949b',mbconv:'#31949b',skip:'#c98948',depthwise:'#31949b',pointwise:'#2c6fb7',output:'#4e647c'};
  const kindLabels={input:'입력',conv:'합성곱',pool:'풀링·서브샘플링',fc:'완전연결',branch:'병렬 분기',dense:'이전 특징을 이어 붙이는 블록',mbconv:'공간 합성곱·SE·채널 투영 블록',skip:'잔차 연결',depthwise:'채널별 공간 합성곱',pointwise:'1×1 채널 결합',output:'출력'};
  function build({technology=[],models=window.AtlasCnnThemeData?.models||[],edges=window.AtlasCnnThemeData?.edges||[],filters={}}={}){
    const targets=new Map(technology.map(row=>[row.id,row])),catalogue=new Map();
    for(const item of models)if(item?.id&&!catalogue.has(item.id))catalogue.set(item.id,item);
    for(const row of technology)if(row.cnnModel&&!catalogue.has(row.id))catalogue.set(row.id,{...row.cnnModel,id:row.id,targetId:row.id,year:row.year});
    const all=[...catalogue.values()].map(item=>({...item,title:item.label,label:item.label,track:'neural',summary:item.idea,
      aliases:[item.family,item.architecture,item.dateLabel,item.task==='detection'?'탐지 detection':'분류 classification',...arr(item.stages).map(s=>s.label)],
      target:targets.get(item.targetId)||null}));
    const rows=window.AtlasThemeMapCore.filter(all,{...filters,scope:'all'}).filter(row=>filters.scope==='linked'?!!row.target:!['classification','detection'].includes(filters.scope)||row.task===filters.scope);
    const ids=new Set(rows.map(row=>row.id));
    const connections=edges.filter(edge=>ids.has(edge.fromId)&&ids.has(edge.toId)&&arr(edge.sources).some(s=>/^https?:\/\//.test(s.url||''))).map(edge=>({...edge,kind:edge.kind==='citation'?'cnn-citation':'cnn-comparison',directed:edge.kind==='citation',evidence:[{description:edge.description||edge.label}]}));
    return {all,rows,edges:connections};
  }
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
  function glyph(row){
    const s=svg('svg',{viewBox:'0 0 280 78','aria-hidden':'true',focusable:'false',class:'tm-cnn-glyph'});
    const path=(d,color='#a0b0c1',width=1.8)=>s.append(svg('path',{d,stroke:color,'stroke-width':width,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}));
    const text=(x,y,t,size=11,color='#3f5773')=>{const n=svg('text',{x,y,'text-anchor':'middle',fill:color,'font-size':size,'font-family':'sans-serif'});n.textContent=t;s.append(n);};
    const box=(x,y,w,h,label,kind='conv')=>{s.append(svg('rect',{x,y,width:w,height:h,rx:3,fill:(colors[kind]||colors.conv)+'16',stroke:colors[kind]||colors.conv,'stroke-width':1.5}));if(label)text(x+w/2,y+h/2+4,label,10);};
    if(row.glyph==='inception'){
      path('M18 39 H42 M42 9 V69 M218 9 V69 M218 39 H260');
      for(const y of [9,29,49,69])path(`M42 ${y} H218`);
      box(57,1,48,16,'1×1','pointwise');box(57,21,48,16,'1×1','pointwise');box(124,21,64,16,'3×3');
      box(57,41,48,16,'1×1','pointwise');box(124,41,64,16,'5×5');box(57,61,48,16,'pool','pool');box(124,61,64,16,'1×1','pointwise');
      text(251,62,'concat',10);
    }else if(row.glyph==='residual'||row.glyph==='convnext'){
      path('M12 47 H267');const names=row.glyph==='residual'?['1×1','3×3','1×1']:['DW 7×7','1×1 ↑','1×1 ↓'];
      for(let i=0;i<3;i++)box(32+i*62,31,49,32,names[i],i===0&&row.glyph==='convnext'?'depthwise':'conv');
      path('M15 47 V10 H242 V34',colors.skip,2.3);s.append(svg('circle',{cx:242,cy:47,r:12,fill:'#fff',stroke:colors.skip,'stroke-width':2}));text(242,52,'+',17,colors.skip);
    }else if(row.glyph==='dense'){
      path('M8 58 H273');for(let i=0;i<4;i++){const x=22+i*63;box(x,43,43,29,'H'+i);for(let j=i+1;j<4;j++)path(`M${x+21} 43 V${8+i*8} H${43+j*63} V43`,colors.branch,1.6);}
      text(140,20,'concat',10,colors.branch);
    }else if(row.glyph==='depthwise'){
      box(7,25,37,31,'X','input');path('M44 40 H55 M55 15 V63 M125 15 V63 M125 40 H148 M198 40 H251');for(const y of [15,39,63])path(`M55 ${y} H68 M111 ${y} H125`);
      for(let i=0;i<3;i++)box(68,7+i*24,43,17,'3×3','depthwise');box(149,22,49,37,'1×1','pointwise');text(90,77,'DW',11,colors.depthwise);text(175,77,'PW',11,colors.pointwise);box(252,26,21,29,'','output');
    }else{
      const stages=arr(row.stages),count=Math.max(stages.length,1),step=264/count;
      for(let i=0;i<count;i++){
        const stage=stages[i]||{kind:'conv',label:'C'},x=8+i*step,w=Math.max(13,step-9),h=stage.kind==='pool'?23:stage.kind==='fc'?30:40;
        if(i<count-1)path(`M${x+w} 35 H${x+step}`);
        const repeat=Math.min(3,Math.max(1,Number(stage.repeat)||1));for(let k=repeat-1;k>=0;k--)box(x+k*2,35-h/2-k*2,w-4,h,'',stage.kind);
        const symbol=stage.kind==='input'?'X':stage.kind==='mbconv'?'MB':stage.kind==='dense'?'DB':stage.kind==='pool'?(row.glyph==='lenet'||row.glyph==='early'?'S':'P'):stage.kind==='fc'?'F':stage.kind==='output'?'Y':stage.kind==='depthwise'?'DW':stage.kind==='pointwise'?'1×1':'C';
        text(x+w/2,40,symbol,11);if(stage.repeat>1)text(x+w/2,68,'×'+stage.repeat,10);
      }
      if(row.glyph==='compound')text(140,77,'depth × width × resolution',10,colors.branch);
    }
    return s;
  }
  function renderNode(row,{selected,onSelect}){
    const b=el('button','tm-node tm-cnn-node');b.type='button';b.dataset.themeNode=row.id;b.dataset.track='neural';
    Object.assign(b.style,{left:row.x+'px',top:row.y+'px',width:row.width+'px',height:row.height+'px'});
    b.setAttribute('aria-label',`CNN 모델 ${row.label} · ${row.year} · 구조 보기`);b.setAttribute('aria-pressed',String(selected));b.setAttribute('aria-controls','tm-cnn-inspector');
    const meta=el('span','tm-cnn-node-meta',row.year+' · '+(row.task==='detection'?'물체 탐지':'이미지 분류'));
    const title=el('strong','tm-cnn-node-title',row.label),note=el('span','tm-cnn-node-note',row.family+(row.target?' · 상세 카드 연결':''));
    b.append(meta,title,glyph(row),note);b.title=row.idea;b.addEventListener('click',()=>onSelect(row));return b;
  }
  function inspector(host,row,{onOpenWork}={}){
    host.replaceChildren();host.hidden=!row;if(!row)return;host.dataset.model=row.id;
    const eyebrow=el('p','tm-cnn-inspector-meta',row.dateLabel||String(row.year));const title=el('h4','tm-cnn-inspector-title',row.label);title.setAttribute('aria-live','polite');
    host.append(eyebrow,title,el('p','tm-cnn-idea',row.idea));
    const figure=el('figure','tm-cnn-block');figure.append(glyph(row),el('figcaption','', ['inception','residual','dense','depthwise','convnext'].includes(row.glyph)?'연결 방식을 비교하는 대표 블록 · 아래에서 전체 구조를 읽습니다':'원문에서 재구성한 구조 요약 · 모든 연산을 같은 크기로 그린 것은 아닙니다'));host.append(figure);
    host.append(el('h5','','전체 구조'),el('p','tm-cnn-architecture',row.architecture));
    const list=el('ol','tm-cnn-stages');for(const stage of arr(row.stages)){const li=el('li');li.style.setProperty('--cnn-stage-color',colors[stage.kind]||colors.conv);li.append(el('strong','',stage.label+(stage.repeat>1?' × '+stage.repeat:'')),el('span','',kindLabels[stage.kind]||'구조 블록'));list.append(li);}host.append(list);
    if(row.limitation)host.append(el('p','tm-cnn-limitation',row.limitation));
    if(row.target){
      const button=el('button','tm-cnn-open-detail','기존 상세 카드 열기');button.type='button';button.addEventListener('click',()=>onOpenWork?.(row.target));host.append(button);
      if(window.AtlasPaperArchitecture?.keyForRecord(row.target)){
        const detail=el('details','tm-cnn-original');detail.append(el('summary','','원논문 구조 그림 보기'));let mounted=false;
        detail.addEventListener('toggle',()=>{if(detail.open&&!mounted){mounted=true;const section=window.AtlasPaperArchitecture.mountForRecord(detail,row.target);const viewer=section?.querySelector('.paper-architecture-viewer'),button=section?.querySelector('[aria-controls]');if(viewer){viewer.id='tm-cnn-'+viewer.id;if(button)button.setAttribute('aria-controls',viewer.id);}}});host.append(detail);
      }
    }else host.append(el('p','tm-cnn-detail-status','이 모델은 현재 구조 요약과 원문으로 읽을 수 있습니다.'));
    const references=el('div','tm-cnn-references');references.append(el('h5','','근거 원문'));
    for(const ref of arr(row.sources)){if(!/^https?:\/\//.test(ref.url||''))continue;const a=el('a','',ref.title||'원문');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';references.append(a);if(ref.location)references.append(el('span','',ref.location));}host.append(references);
  }
  function preview(){
    const host=el('div','tm-preview tm-cnn-preview');host.setAttribute('aria-hidden','true');
    for(const [target,label,kind]of [['lenet','LeNet','lenet'],['alexnet','AlexNet','alexnet'],[null,'ResNet','residual']]){
      const row=arr(window.AtlasCnnThemeData?.models).find(m=>target?m.targetId===target:m.glyph===kind)||{glyph:kind,stages:[{kind:'conv'},{kind:'pool'},{kind:'conv'},{kind:'fc'}]};
      const item=el('span','tm-cnn-preview-item');item.append(el('strong','',label),glyph(row));host.append(item);
    }return host;
  }
  window.AtlasCnnView=Object.freeze({build,glyph,renderNode,inspector,preview});
})();

/* Language representation diagrams: a hypothesis, a document vector and a learned word vector are different objects. */
(function(){
  'use strict';
  const categories={foundations:'함께 쓰인 말·문서 검색의 기초',representation:'학습하는 단어 벡터',sequence:'문장 읽기·단어 정보·번역',transformer:'Transformer 계열'};
  const colors={input:'var(--tm-art-line)',comparison:'var(--tm-art-purple)',weighting:'var(--tm-art-purple)',projection:'var(--tm-art-purple)',token:'var(--tm-art-line)',term:'var(--tm-art-line)',context:'var(--tm-art-purple)',weight:'var(--tm-art-purple)',vector:'var(--tm-accent)',embedding:'var(--tm-accent)',matrix:'var(--tm-art-purple)',decompose:'var(--tm-art-purple)',recurrent:'var(--tm-accent)',attention:'var(--tm-art-teal)',encoder:'var(--tm-accent)',decoder:'var(--tm-art-orange)',objective:'var(--tm-art-text)',output:'var(--tm-art-text)'};
  const stageLabels={input:'분석 대상',comparison:'관계 비교',weighting:'중요도 가중',projection:'저차원 변환',token:'토큰 입력',term:'단어·문서',context:'등장 환경',weight:'가중치',vector:'수치 표현',embedding:'학습한 공유 표현',matrix:'빈도·가중치·동시출현 통계의 표',decompose:'저차원 분해',recurrent:'앞선 시점의 정보 전달',attention:'참고할 정보 결합',encoder:'입력 문장의 정보 만들기',decoder:'다음 출력 예측',objective:'학습·사용 목표',output:row=>row.id==='distributional-hypothesis'?'분포와 의미의 연관':row.category==='foundations'?'가중치·표현·비교 결과':'표현·예측 출력'};
  const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
  function glyph(row){
    const s=svg('svg',{viewBox:'0 0 280 82','aria-hidden':'true',focusable:'false',class:'tm-nlp-glyph'});
    const text=(x,y,t,size=11,c='var(--tm-art-text)')=>{const n=svg('text',{x,y,'text-anchor':'middle',fill:c,'font-size':size,'font-family':'sans-serif'});n.textContent=t;s.append(n);};
    const path=(d,c='var(--tm-art-line)',w=1.6)=>s.append(svg('path',{d,stroke:c,'stroke-width':w,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}));
    const box=(x,y,w,h,t,kind='embedding')=>{const c=colors[kind]||'var(--tm-accent)';s.append(svg('rect',{x,y,width:w,height:h,rx:3,stroke:c,fill:c,'fill-opacity':'var(--tm-glyph-tint)','stroke-width':1.5}));if(t)text(x+w/2,y+h/2+4,t,10,c);};
    const arrow=(x,y,xx,yy,c='var(--tm-art-line)')=>{path(`M${x} ${y} L${xx} ${yy}`,c);if(y===yy)path(`M${xx-5} ${yy-4} L${xx} ${yy} L${xx-5} ${yy+4}`,c);};
    const matrix=(x,y,rows,cols,mask=false)=>{for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const rect=svg('rect',{x:x+j*13,y:y+i*11,width:10,height:8,rx:1,stroke:'var(--tm-line-strong)','stroke-width':.7,fill:mask&&j>i?'var(--tm-matrix-masked)':(i+j)%3===0?'var(--tm-matrix-strong)':'var(--tm-matrix-fill)'});s.append(rect);}if(mask)text(x+25,y+rows*11+12,'미래 가림',10);};
    switch(row.glyph){
      case 'distribution':
        text(53,17,'등장 환경',11);box(8,26,98,20,'… A …','context');box(8,55,98,20,'… B …','context');
        path('M112 35 H136 V63 H112','var(--tm-art-purple)');arrow(136,49,164,49);box(171,29,99,39,'환경의 차이','context');text(220,78,'분포를 비교',10);break;
      case 'tfidf':
        box(7,25,60,33,'TF','weight');text(84,47,'×',19);box(104,25,64,33,'IDF','weight');arrow(175,42,208,42);box(215,25,57,33,'w(t,d)','vector');text(37,16,'문서 안',10);text(136,16,'문서 집합',10);break;
      case 'space':
        path('M46 67 V8 M46 67 H248');text(26,15,'term₂',10);text(247,80,'term₁',10);
        arrow(46,67,200,22,'var(--tm-accent)');arrow(46,67,161,34,'var(--tm-art-purple)');path('M81 60 Q85 48 81 45','var(--tm-art-line)');text(216,22,'문서 d',10);text(176,42,'질의 q',10);break;
      case 'lsa':
        matrix(10,17,4,5);text(38,77,'X',12);arrow(82,40,106,40);box(114,17,39,43,'Uₖ','decompose');box(162,27,32,25,'Σₖ','decompose');box(204,17,60,43,'Vₖᵀ','decompose');text(183,77,'저차원 근사',10);break;
      case 'feedforward':
        box(5,5,38,22,'wₜ₋₂','token');box(5,48,38,22,'wₜ₋₁','token');box(67,9,45,54,'C','embedding');path('M44 16 H67 M44 59 H67');arrow(113,36,146,36);box(151,15,43,43,'h','encoder');arrow(195,36,223,36);box(228,15,45,43,'P(wₜ)','output');text(90,81,'공유 벡터',10);break;
      case 'embedding':
        box(5,13,61,23,'문맥','token');arrow(69,24,91,24);box(96,13,58,23,'단어','embedding');text(220,28,'CBOW',11);
        box(5,49,61,23,'단어','embedding');arrow(69,60,91,60);box(96,49,58,23,'문맥','token');text(220,64,'Skip-gram',11);break;
      case 'global-cooccurrence':
        matrix(9,9,5,5);arrow(81,37,107,37);text(193,30,'vᵢ · uⱼ + bᵢ + cⱼ',13);text(193,51,'≈ log Xᵢⱼ',13);text(191,77,'함께 나온 횟수의 로그값을 근사하는 벡터',10);break;
      case 'recurrent':
        path('M4 12 H274','var(--tm-art-teal)',2.2);text(138,9,'c',10,'var(--tm-art-teal)');for(let i=0;i<3;i++){box(16+i*91,29,64,33,['t−1','t','t+1'][i],'recurrent');if(i<2)arrow(81+i*91,46,105+i*91,46);path(`M${48+i*91} 12 V29`);}
        text(139,80,'1997 · 입력·출력 게이트',10);break;
      case 'seq2seq':
        for(let i=0;i<3;i++){box(5+i*34,29,27,28,'h','encoder');if(i<2)arrow(32+i*34,43,39+i*34,43);}arrow(102,43,119,43);box(121,27,33,33,'c','embedding');arrow(155,43,172,43);
        for(let i=0;i<3;i++){box(177+i*34,29,27,28,'y','decoder');if(i<2)arrow(204+i*34,43,211+i*34,43);}text(52,18,'encoder',10);text(220,18,'decoder',10);text(140,78,'고정 길이 벡터',10);break;
      case 'cross-attention':
        for(let i=0;i<4;i++){box(9+i*64,3,52,20,'h'+(i+1),'encoder');path(`M${35+i*64} 24 L140 48`);text(35+i*64,39,'α'+(i+1),10,'var(--tm-art-teal)');}box(111,48,58,26,'cₜ','attention');arrow(171,61,211,61);box(215,48,56,26,'yₜ','decoder');break;
      case 'contextual':
        for(let i=0;i<4;i++){box(5+i*69,8,56,20,'→ h','recurrent');box(5+i*69,47,56,20,'h ←','recurrent');if(i<3){arrow(61+i*69,18,74+i*69,18);path(`M${74+i*69} 57 H${61+i*69} M${66+i*69} 53 L${61+i*69} 57 L${66+i*69} 61`);}}
        path('M102 29 V39 H175 V46','var(--tm-art-teal)');text(140,80,'별도 양방향 LM · 층 표현 결합',10);break;
      case 'transformer':
        box(11,13,94,23,'Self-attn','encoder');box(11,47,94,23,'FFN','encoder');path('M58 46 V37');box(168,6,101,20,'Masked attn','decoder');box(168,33,101,20,'Cross-attn','attention');box(168,60,101,20,'FFN','decoder');path('M219 27 V33 M219 54 V60');arrow(107,49,164,43,'var(--tm-art-teal)');text(134,22,'K,V',10);break;
      case 'encoder':
        box(7,6,116,25,'Encoder × L','encoder');for(let i=0;i<4;i++){box(8+i*29,57,24,18,i===2?'M':'w','token');for(let j=0;j<4;j++)path(`M${20+i*29} 56 L${20+j*29} 34`,'var(--tm-line-strong)',1);}box(161,11,110,27,'MLM · NSP','objective');arrow(125,19,157,24);text(212,63,'층마다 양방향 문맥',10);break;
      case 'decoder':
        matrix(6,5,4,4,true);box(86,9,112,26,'Decoder × L','decoder');arrow(61,24,83,24);arrow(199,22,225,22);box(231,9,44,26,'P(wₜ)','output');
        text(181,64,row.id==='gpt1'?'사전학습 → 과제 조정':row.id==='gpt2'?'언어모형 → zero-shot':'예시 문맥 · 가중치 고정',11);break;
      default: box(20,24,80,30,'표현','embedding');arrow(102,39,166,39);box(170,24,90,30,'문맥·목표','objective');
    }
    return s;
  }
  const shared=window.AtlasStructureView.create({
    type:'nlp',metadataKey:'nlpModel',getData:()=>window.AtlasNlpThemeData||{},glyph,stageColors:colors,stageLabels,noun:'개념·모델',
    nodeMeta:row=>categories[row.category]||row.family||'언어 표현',scopeFilter:(row,scope)=>!Object.hasOwn(categories,scope)||row.category===scope,
    sectionTitle:row=>row.category==='foundations'?'무엇을 숫자로 바꾸고 비교하나':'입력·계산·학습 목표',
    actionLabel:row=>row.category==='foundations'?'비교하는 대상 보기':'구조와 학습 목표 보기',
    figureCaption:row=>row.category==='foundations'?'원문 개념을 설명하는 자체 도식 · 원문의 계산 결과나 신경망 아키텍처가 아닙니다':'정보 흐름과 목표를 요약한 자체 도식 · 모든 층·연산·학습 결과를 그린 것은 아닙니다',
    originalSummary:'원문 그림 보기'
  });
  function preview(){
    const host=document.createElement('div');host.className='tm-preview tm-cnn-preview tm-nlp-preview';host.setAttribute('aria-hidden','true');
    for(const [id,label,kind]of [['vector-space-model','문서 벡터','space'],['word2vec','단어 벡터','embedding'],['bert','문맥 표현','encoder']]){
      const row=(window.AtlasNlpThemeData?.models||[]).find(m=>m.id===id)||{glyph:kind};const item=document.createElement('span');item.className='tm-cnn-preview-item';const title=document.createElement('strong');title.textContent=label;item.append(title,glyph(row));host.append(item);
    }return host;
  }
  window.AtlasNlpView=Object.freeze({...shared,glyph,preview,categories});
})();

/* Live thematic maps reuse the catalogue; no poster-sized list of identities is frozen here. */
(function(){
  'use strict';
  const labels={neural:'연결주의 AI',symbolic:'심볼릭 AI',hybrid:'결합 연구',foundations:'기초·다른 연구',industry:'기업·인프라',unknown:'다른 연구'};
  const relationLabels={advisor:'지도 관계',collaboration:'공동연구',influence:'영향',cofounder:'공동창업',debate:'논쟁',institution:'기관 인연',related:'함께 읽을 연구','cnn-citation':'원문에 명시된 설계 배경','cnn-comparison':'구조 아이디어 비교','nlp-citation':'원문에 명시된 참고·설계 배경','nlp-comparison':'개념·표현 방식 비교'};
  const relationColors={advisor:'var(--tm-accent)',collaboration:'var(--tm-muted)',influence:'var(--tm-art-teal)',cofounder:'var(--tm-art-purple)',debate:'var(--tm-art-orange)',institution:'var(--tm-gold)',related:'var(--tm-art-line)','cnn-citation':'var(--tm-accent)','cnn-comparison':'var(--tm-art-line)','nlp-citation':'var(--tm-accent)','nlp-comparison':'var(--tm-art-line)'};
  // Presentation aliases never decide which records exist or where a card opens.
  const shortTitles={
    'nested-learning':'Nested Learning·HOPE · 기억의 갱신 주기',
    'dreamzero':'DreamZero · 영상과 행동을 함께 생성',
    'vjepa2':'V-JEPA 2 · 장면과 행동 결과 예측',
    'alphaevolve':'AlphaEvolve · 프로그램 실행·평가',
    'turing-computable-numbers':'튜링 계산 모형','turing-ace-proposal':'ACE · 범용 계산기 설계','turing-intelligent-machinery':'비조직 기계와 학습','turing-computing-machinery':'튜링 테스트',
    'church-unsolvable-problem':'λ-계산 · 계산가능성','church-lambda-calculus':'λ-계산','newman-decision-problem':'결정문제와 계산','hebb-organization-1949':'헵 · 연결 변화와 기억',
    'mcculloch-pitts':'신경 활동의 논리 모형','logic-theorist':'Logic Theorist · 증명 탐색','perceptron':'퍼셉트론','advice-taker':'Advice Taker · 지식과 추론',
    'resolution':'Resolution · 반증','strips':'STRIPS · 행동 계획','prolog':'Prolog · 논리 프로그래밍','frames':'프레임 · 지식표현','expert-systems':'전문가 시스템',
    'backprop':'역전파 · 내부 표현 학습','kbann':'KBANN · 규칙에서 시작하는 망','ontology':'온톨로지','ontology-sharing':'온톨로지 · 개념의 공유',
    'lstm':'LSTM · 게이트와 기억','lenet':'LeNet-5 · 가중치 공유','cilp':'C-IL²P · 규칙과 신경망','rdf':'RDF · 관계로 적는 지식','semantic-web':'시맨틱 웹',
    'neural-language-model':'신경망 언어모형','owl':'OWL · 개념 정의와 추론','sparql':'SPARQL · 그래프 질의','imagenet':'ImageNet · 이미지와 정답','sparse-filtering':'희소 필터링',
    'alexnet':'AlexNet · 깊은 시각 표현','word2vec':'Word2Vec · 단어 벡터','seq2seq':'Seq2Seq · 읽는 망과 쓰는 망','gan':'GAN · 생성과 판별',
    'distillation-2015':'지식 증류 · 교사의 분포','yolo':'YOLO · 종류와 위치 예측','alphago':'AlphaGo · 직관과 탐색','transformer':'어텐션 · Transformer',
    'maml':'MAML · 빨리 배울 출발점','visual-genome':'Visual Genome · 장면 관계','deepar':'DeepAR · 확률 시계열 예측','deepproblog':'DeepProbLog · 인식과 확률 논리',
    'gpt1':'GPT · 다음 단어 학습','bert':'BERT · 양방향 문맥','nscl':'NS-CL · 장면과 프로그램','transformer-xl':'Transformer-XL · 구간의 기억','gpt2':'GPT-2 · 과제의 전이',
    'vit':'ViT · 이미지 패치','gpt3':'GPT-3 · 문맥 속 예시','dreamcoder':'DreamCoder · 프로그램 학습','alphafold2':'AlphaFold 2 · 단백질 구조','ltn':'LTN · 논리 조건과 학습',
    'constitutional-ai':'Constitutional AI · 원칙과 비평','instructgpt':'InstructGPT · 사람의 선호','chatgpt':'ChatGPT · 대화와 피드백',
    'llama':'LLaMA · 규모와 학습량','dit':'DiT · Transformer 확산모형','alphageometry':'AlphaGeometry · 제안과 증명','deepseek-v2':'DeepSeek-V2 · 희소 계산',
    'chronos':'Chronos · 시간의 표현','sora':'Sora · 시공간 패치','alphaproof':'AlphaProof · 학습과 검증','deepseek-r1':'DeepSeek-R1 · 보상과 추론','qwen3':'Qwen3 · 추론과 직답','pi05':'π0.5 · 말과 행동','kimi-k2':'Kimi K2 · 도구의 실행'
  };
  function displayTitle(row){
    if(typeof row.mapLabel==='string'&&row.mapLabel.trim())return row.mapLabel.trim();
    if(shortTitles[row.id])return shortTitles[row.id];
    if(/^turing.*1936|^turing.*computable/.test(row.id))return '튜링 계산 모형';
    if(/^church.*1936|^church.*unsolvable/.test(row.id))return 'λ-계산 · 계산가능성';
    return row.label||row.nameKo||row.name||row.title;
  }
  const DEFAULT_ZOOM=.6,MIN_ZOOM=.05,MAX_ZOOM=1.6;
  const modelThemes={
    cnn:{view:()=>window.AtlasCnnView,title:'CNN · 이미지 처리 구조가 달라진 과정',selection:'선택한 CNN 모델',countLabel:'개 모델',defaultTarget:'lenet',placeholder:'예: LeNet, ResNet, 잔차, 2016',scopes:[['all','모든 CNN 모델'],['classification','이미지 분류'],['detection','물체 탐지'],['linked','기존 상세 카드가 있는 모델']]},
    nlp:{view:()=>window.AtlasNlpView,title:'NLP · 문서 검색부터 단어 예측·번역까지',selection:'선택한 NLP 개념·모델',countLabel:'개 개념·모델',defaultId:'distributional-hypothesis',placeholder:'예: 분포 가설, 문서 벡터, Word2Vec, 문맥',scopes:[['all','모든 개념·모델'],['foundations','함께 쓰인 말·문서 검색의 기초'],['representation','학습하는 단어 벡터'],['sequence','순차 처리·문맥·번역'],['transformer','Transformer 계열'],['linked','기존 상세 카드가 있는 항목']]}
  };
  const structureTheme=()=>modelThemes[state.map]||null;
  const state={map:'gallery',query:'',track:'all',fromYear:'',toYear:'',scope:'enhanced',edge:'',selectedModel:'',zoom:DEFAULT_ZOOM,active:false};
  let config=null,ui=null,model=null,disposers=[];
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
  const btn=(text,cls,action)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',action);return b;};
  const source=value=>typeof value==='function'?value():value;
  const read=()=>({events:source(config.events)||window.TIMELINE_DATA||[],profiles:source(config.profiles)||window.AtlasPeople?.profiles||[],relations:source(config.relations)||window.AtlasPersonBackground?.graphEdges||[]});
  const filters=()=>({query:state.query,track:state.track,fromYear:state.fromYear,toYear:state.toYear,scope:state.scope});
  const safeYear=value=>/^\d{4}$/.test(String(value||''))?String(value):'';
  function updateRoute(push=false){
    if(!config)return;
    const p=new URLSearchParams({themes:state.map});
    if(state.map!=='gallery'){
      if(state.query)p.set('mq',state.query);if(state.track!=='all')p.set('track',state.track);
      if(state.fromYear)p.set('from',state.fromYear);if(state.toYear)p.set('to',state.toYear);
      const defaultScope=state.map==='people'?'enhanced':'all';if(state.scope!==defaultScope)p.set('scope',state.scope);
      if(state.zoom!==DEFAULT_ZOOM)p.set('zoom',String(Math.round(state.zoom*100)));
      if(structureTheme()&&state.selectedModel)p.set('model',state.selectedModel);
    }
    try{if(location.hash!=='#'+p)history[push?'pushState':'replaceState'](null,'','#'+p);}catch{}
  }
  function setMap(kind,write=true){
    state.map=['people','technology',...Object.keys(modelThemes)].includes(kind)?kind:'gallery';state.edge='';
    state.scope=state.map==='people'?'enhanced':'all';state.query='';state.track='all';state.fromYear='';state.toYear='';
    sync();render();if(write)updateRoute(true);
    if(kind!=='gallery')ui.panelHeading.focus({preventScroll:true});
  }
  function openRoute(params){
    if(!config)return;
    state.map=['people','technology',...Object.keys(modelThemes)].includes(params.get('themes'))?params.get('themes'):'gallery';
    state.query=params.get('mq')||'';state.track=Object.hasOwn(labels,params.get('track'))?params.get('track'):'all';
    state.fromYear=safeYear(params.get('from'));state.toYear=safeYear(params.get('to'));
    state.scope=['all','enhanced','connected','featured',...Object.values(modelThemes).flatMap(theme=>theme.scopes.map(([id])=>id))].includes(params.get('scope'))?params.get('scope'):state.map==='people'?'enhanced':'all';
    state.selectedModel=params.get('model')||'';
    const zoom=Number(params.get('zoom'));state.zoom=Number.isFinite(zoom)&&zoom>0?Math.min(MAX_ZOOM,Math.max(MIN_ZOOM,zoom/100)):DEFAULT_ZOOM;
    state.edge='';sync();render();
  }
  function applyZoom(value,preserveCenter=true,write=true){
    if(!ui?.bounds)return;
    const oldZoom=state.zoom,viewport=ui.scroll;
    const leftGap=Math.max(0,(viewport.clientWidth-ui.canvas.offsetWidth)/2);
    const x=(viewport.scrollLeft+viewport.clientWidth/2-leftGap)/oldZoom,y=(viewport.scrollTop+viewport.clientHeight/2)/oldZoom;
    state.zoom=Math.round(Math.min(MAX_ZOOM,Math.max(MIN_ZOOM,value))*100)/100;
    ui.stage.style.transform=`scale(${state.zoom})`;ui.stage.style.setProperty('--tm-zoom',state.zoom);
    ui.canvas.style.width=Math.ceil(ui.bounds.width*state.zoom)+'px';ui.canvas.style.height=Math.ceil(ui.bounds.height*state.zoom)+'px';
    ui.zoomValue.textContent=Math.round(state.zoom*100)+'%';ui.zoomOut.disabled=state.zoom<=MIN_ZOOM;ui.zoomIn.disabled=state.zoom>=MAX_ZOOM;
    if(preserveCenter){const nextGap=Math.max(0,(viewport.clientWidth-ui.canvas.offsetWidth)/2);viewport.scrollLeft=x*state.zoom+nextGap-viewport.clientWidth/2;viewport.scrollTop=y*state.zoom-viewport.clientHeight/2;}
    if(write)updateRoute();
  }
  function fitMap(){
    if(!ui?.bounds)return;
    applyZoom(Math.floor(Math.min(1,(ui.scroll.clientWidth-2)/ui.bounds.width,(ui.scroll.clientHeight-2)/ui.bounds.height)*100)/100,false);
    ui.scroll.scrollLeft=0;ui.scroll.scrollTop=0;
  }
  function field(text,input){const label=el('label','tm-field');label.append(el('span','tm-field-label',text),input);return label;}
  function makeSelect(name,options){const select=el('select');select.setAttribute('aria-label',name);for(const[value,text]of options){const o=el('option','',text);o.value=value;select.append(o);}return select;}
  function change(){
    state.query=ui.query.value;state.track=ui.track.value;state.scope=ui.scope.value;state.fromYear=ui.from.value;state.toYear=ui.to.value;state.edge='';
    const invalid=state.fromYear&&state.toYear&&Number(state.fromYear)>Number(state.toYear);
    ui.from.setCustomValidity(invalid?'시작 연도를 끝 연도보다 작게 입력해 주세요.':'');
    ui.validation.textContent=invalid?'시작 연도를 끝 연도보다 작게 입력해 주세요.':'';ui.validation.hidden=!invalid;
    render();updateRoute();
  }
  function scopeOptions(){
    const current=state.scope;ui.scope.replaceChildren();
    const opts=state.map==='people'?[['enhanced','상세 인물'],['all','전체 인물'],['connected','관계가 있는 인물']]:structureTheme()?structureTheme().scopes:[['all','모든 연구 기록'],['featured','전체 연표의 연구']];
    for(const[v,t]of opts){const o=el('option','',t);o.value=v;ui.scope.append(o);}
    if(!opts.some(x=>x[0]===current))state.scope=state.map==='people'?'enhanced':'all';ui.scope.value=state.scope;
  }
  function sync(){
    if(!ui)return;scopeOptions();ui.query.value=state.query;ui.track.value=state.track;ui.from.value=state.fromYear;ui.to.value=state.toYear;
    ui.validation.hidden=true;ui.from.setCustomValidity('');
    ui.trackField.hidden=!!structureTheme();if(structureTheme()){state.track='all';ui.track.value='all';}
    const presets=state.map==='nlp'?[['전체 시대','',''],['1950–1992','1950','1992'],['1993–2013','1993','2013'],['2014–2017','2014','2017'],['2018년 이후','2018','']]:state.map==='cnn'?[['전체 시대','',''],['1980–1999','1980','1999'],['2000–2014','2000','2014'],['2015–2017','2015','2017'],['2018년 이후','2018','']]:[['전체 시대','',''],['1930–1969','1930','1969'],['1970–1999','1970','1999'],['2000–2017','2000','2017'],['2018년 이후','2018','']];
    ui.eras.querySelectorAll('button').forEach((b,i)=>{b.textContent=presets[i][0];b.dataset.from=presets[i][1];b.dataset.to=presets[i][2];});
    ui.query.placeholder=state.map==='people'?'예: 튜링, 힌턴, 논리':structureTheme()?structureTheme().placeholder:'예: 어텐션, LSTM, 1986';
    for(const b of ui.mapTabs){const on=b.dataset.map===state.map;b.setAttribute('aria-pressed',String(on));b.classList.toggle('active',on);}
  }
  function makePreview(kind){
    if(modelThemes[kind]?.view()?.preview)return modelThemes[kind].view().preview();
    const preview=el('div','tm-preview tm-preview-'+kind);preview.setAttribute('aria-hidden','true');
    const graphic=svg('svg',{viewBox:'0 0 360 156',focusable:'false'});
    const line=(x1,y1,x2,y2)=>graphic.append(svg('path',{d:`M${x1} ${y1} V${(y1+y2)/2} H${x2} V${y2}`,stroke:'var(--tm-art-line)','stroke-width':2,fill:'none'}));
    line(78,50,180,103);line(281,50,180,103);line(78,50,281,50);preview.append(graphic);
    const entries=kind==='people'?[['geoffrey-hinton','힌턴'],['ilya-sutskever','수츠케버'],['alex-krizhevsky','크리제프스키']]:[['transformer','Attention'],['backprop','Gradient'],['deepproblog','Logic']];
    const locs=[[31,14],[235,14],[133,88]];
    for(let i=0;i<entries.length;i++){
      const item=el('span','tm-preview-chip');item.style.left=(locs[i][0]/360*100)+'%';item.style.top=locs[i][1]+'px';
      if(kind==='people'){
        const p=(source(config.profiles)||window.AtlasPeople?.profiles||[]).find(p=>p.id===entries[i][0]);
        if(p&&window.AtlasPortraits){const face=window.AtlasPortraits.createAvatar(p,{className:'tm-preview-face'});item.append(face);}
      }else item.append(el('span','tm-preview-symbol',['Q·K','∂L','p(a)'][i]));
      item.append(el('strong','',entries[i][1]));preview.append(item);
    }
    if(kind==='people')preview.append(el('span','tm-preview-caption','2012 · AlexNet 공동저술'));
    return preview;
  }
  function init(options={}){
    if(config)return window.AtlasThemeMaps;
    const root=typeof options.root==='string'?document.querySelector(options.root):options.root||document.getElementById('theme-maps-shell');
    if(!root||!window.AtlasThemeMapCore)return null;
    config={...options,root};root.classList.add('theme-maps-shell');root.setAttribute('aria-label','테마별 지도');
    const heading=el('header','tm-heading');heading.append(el('span','tm-eyebrow','AI 과거와 미래 · 테마별 지도'),el('h2','','테마별로 보는 AI 역사'),el('p','','인물을 눌러 연구 기록을 보고, 기술·CNN·NLP 지도에서 구조와 학습 목표를 비교하세요.'));
    const gallery=el('div','tm-gallery');const counts={};
    for(const[kind,title,copy]of [['people','인물과 연구 관계','누가 누구를 가르쳤고, 함께 연구했을까요?'],['technology','기술의 변화와 관련 연구','계산·논리·학습은 어떻게 이어졌을까요?'],['cnn','CNN 모델 구조 비교','층의 수, 병렬 경로, 잔차 연결을 모델별로 비교합니다.'],['nlp','NLP · 검색·단어 예측·번역','문서 검색과 단어 예측·번역에서 입력과 학습 목표를 비교합니다.']]){
      const b=btn('','tm-gallery-card',()=>setMap(kind));b.setAttribute('aria-label',title+' 열기');b.append(makePreview(kind),el('h3','',title),el('p','',copy));
      counts[kind]=el('span','tm-gallery-count');b.append(counts[kind],el('span','tm-gallery-action','지도 열기'));gallery.append(b);
    }
    const panel=el('section','tm-panel');panel.hidden=true;
    const panelTop=el('div','tm-panel-top'),panelHeading=el('h3');panelHeading.tabIndex=-1;
    panelTop.append(panelHeading,btn('테마 목록','tm-back',()=>setMap('gallery')));
    const tabs=el('div','tm-map-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','지도 선택');const mapTabs=[];
    for(const[kind,title]of [['people','인물 관계'],['technology','기술 변화'],['cnn','CNN 모델편'],['nlp','NLP 표현·모델편']]){const b=btn(title,'',()=>setMap(kind));b.dataset.map=kind;tabs.append(b);mapTabs.push(b);}
    const intro=el('p','tm-intro');
    const controls=el('div','tm-controls');
    const query=el('input');query.type='search';query.setAttribute('aria-label','테마 지도에서 검색');query.autocomplete='off';query.addEventListener('input',change);
    const track=makeSelect('지도 연구 흐름',[['all','모든 흐름'],...Object.entries(labels).filter(([id])=>id!=='unknown')]);track.addEventListener('change',change);
    const scope=makeSelect('지도 기록 범위',[]);scope.addEventListener('change',change);
    const from=el('input');from.type='number';from.min='1000';from.max='2099';from.step='1';from.placeholder='처음';from.setAttribute('aria-label','지도 시작 연도');from.addEventListener('input',change);from.addEventListener('change',change);
    const to=el('input');to.type='number';to.min='1000';to.max='2099';to.step='1';to.placeholder='현재';to.setAttribute('aria-label','지도 끝 연도');to.addEventListener('input',change);to.addEventListener('change',change);
    const years=el('div','tm-years');years.append(field('시작 연도',from),field('끝 연도',to));
    const clear=btn('조건 초기화','tm-reset',()=>{state.query='';state.track='all';state.fromYear='';state.toYear='';state.scope=state.map==='people'?'enhanced':'all';state.edge='';sync();render();updateRoute();ui.query.focus({preventScroll:true});});
    const trackField=field('연구 흐름',track);controls.append(field('검색',query),trackField,field('기록 범위',scope),years,clear);
    const validation=el('p','tm-validation');validation.hidden=true;validation.setAttribute('role','alert');
    const eras=el('div','tm-era-options');eras.setAttribute('role','group');eras.setAttribute('aria-label','지도 시대 선택');
    for(const[text,a,b]of [['전체 시대','',''],['1930–1969','1930','1969'],['1970–1999','1970','1999'],['2000–2017','2000','2017'],['2018년 이후','2018','']]){
      const era=btn(text,'',()=>{state.fromYear=era.dataset.from;state.toYear=era.dataset.to;state.edge='';sync();render();updateRoute();});era.dataset.from=a;era.dataset.to=b;eras.append(era);
    }
    const bar=el('div','tm-bar'),status=el('p','tm-count');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    const zoomControls=el('div','tm-size-controls');zoomControls.setAttribute('role','group');zoomControls.setAttribute('aria-label','지도 확대와 축소');
    const zoomOut=btn('−','tm-zoom-step',()=>applyZoom(state.zoom-.1));zoomOut.setAttribute('aria-label','지도 축소');
    const zoomIn=btn('+','tm-zoom-step',()=>applyZoom(state.zoom+.1));zoomIn.setAttribute('aria-label','지도 확대');
    const zoomValue=el('output','tm-zoom-value','60%');zoomValue.setAttribute('aria-label','지도 배율');zoomValue.setAttribute('aria-live','polite');
    zoomControls.append(zoomOut,zoomValue,zoomIn,btn('100%','tm-zoom-reset',()=>applyZoom(1)),btn('전체 보기','tm-zoom-fit',fitMap));
    bar.append(status,zoomControls);
    const legend=el('div','tm-legend');
    const edgeDetail=el('aside','tm-edge-detail');edgeDetail.hidden=true;edgeDetail.setAttribute('aria-label','선택한 지도 관계의 근거');
    const scroll=el('div','tm-scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','계보 지도. 스크롤로 이동하고 확대·축소할 수 있습니다.');
    const canvas=el('div','tm-canvas'),stage=el('div','tm-stage');canvas.append(stage);scroll.append(canvas);
    scroll.addEventListener('keydown',e=>{if(e.target!==scroll)return;if(['+','=','-','0'].includes(e.key)){e.preventDefault();applyZoom(e.key==='0'?1:state.zoom+(e.key==='-'?-.1:.1));}});
    const empty=el('div','tm-empty');empty.hidden=true;empty.append(el('h4','','조건에 맞는 기록이 없습니다'),el('p','','다른 이름·기술을 검색하거나 시대 범위를 넓혀 보세요.'),btn('전체 시대 보기','',()=>{state.fromYear='';state.toYear='';state.query='';state.track='all';sync();render();updateRoute();}));
    const workspace=el('div','tm-cnn-workspace'),structureInspector=el('aside','tm-cnn-inspector');structureInspector.id='tm-structure-inspector';structureInspector.hidden=true;structureInspector.setAttribute('role','region');structureInspector.setAttribute('aria-label','선택한 CNN 모델');workspace.append(scroll,structureInspector);
    const reading=el('p','tm-reading');
    const sourceDetails=el('details','tm-source-details'),sourceSummary=el('summary','','지도와 자료를 읽는 방법');
    sourceDetails.append(sourceSummary,el('p','','기존 인물·연구 기록을 같은 자료에서 읽습니다. 새 기록은 해당 상세 자료에 등록한 뒤 이 화면을 다시 열거나 새로고침하면 함께 나타납니다. 사진 촬영 시점과 대표 연구 연도는 다를 수 있습니다. 기호·작은 구조도는 아이디어를 축약한 자체 그림입니다.'));
    const credits=el('div','tm-credits');sourceDetails.append(credits);
    panel.append(panelTop,tabs,intro,controls,validation,eras,bar,legend,edgeDetail,empty,workspace,reading,sourceDetails);
    root.replaceChildren(heading,gallery,panel);ui={heading,gallery,panel,panelHeading,intro,query,track,trackField,scope,from,to,clear,validation,eras,status,legend,edgeDetail,scroll,canvas,stage,workspace,structureInspector,zoomValue,zoomOut,zoomIn,empty,reading,counts,mapTabs,credits};
    sync();render();
    window.addEventListener('atlas:catalog-updated',()=>{if(state.active)render();});
    return window.AtlasThemeMaps;
  }
  function renderGallery(){
    const all=window.AtlasThemeMapCore.build(read());
    ui.counts.people.textContent=(all.allPeople||all.people||[]).length+'명의 인물 기록';ui.counts.technology.textContent=(all.allTechnology||all.technology||[]).length+'개의 연구 기록';
    ui.counts.cnn.textContent=(window.AtlasCnnView?.build({technology:all.allTechnology}).all.length||0)+'개 모델의 구조 비교';
    ui.counts.nlp.textContent=(window.AtlasNlpView?.build({technology:all.allTechnology}).all.length||0)+'개 개념·모델의 표현 비교';
    return all;
  }
  function markFor(row){
    if(row.nlpModel?.glyph&&window.AtlasNlpView)return window.AtlasNlpView.glyph({...row.nlpModel,id:row.id});
    const k=[row.id,row.title,row.visualId,row.visual].filter(Boolean).join(' ').toLowerCase();
    const supported=new Set(['lambda','tape','threshold','gradient','conv','attention','memory','graph','logic','reward','network','hybrid','evolution','world-model','world-action','multirate']);
    let kind=supported.has(row.mapGlyph)?row.mapGlyph:/deep.*problog|nscl|hybrid|ltn|kbann|cilp/.test(k)?'hybrid':/church|lambda/.test(k)?'lambda':/turing|comput|계산모형/.test(k)?'tape':/backprop|gradient/.test(k)?'gradient':/perceptron|mcculloch/.test(k)?'threshold':/lenet|alexnet|conv|cnn|yolo|시각/.test(k)?'conv':/reinforce|rlhf|instruct|constitutional|feedback|보상/.test(k)?'reward':/transformer|attention|bert|gpt|qwen|어텐션/.test(k)?'attention':/lstm|seq2seq|recurrent|기억/.test(k)?'memory':/ontology|rdf|sparql|semantic|owl|온톨로지/.test(k)?'graph':/logic|prolog|resolution|strips|advice|논리|증명/.test(k)?'logic':'network';
    const s=svg('svg',{viewBox:'0 0 112 80','aria-hidden':'true',focusable:'false',fill:'none'});
    const path=(d,c='var(--tm-art-line)',w=1.8)=>s.append(svg('path',{d,stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}));
    const box=(x,y,w,h,c='var(--tm-accent)',fill='none')=>s.append(svg('rect',{x,y,width:w,height:h,rx:2,stroke:c,'stroke-width':1.6,fill}));
    const dot=(x,y,r=4,c='var(--tm-accent)')=>s.append(svg('circle',{cx:x,cy:y,r,fill:c}));
    const text=(x,y,t,size=12)=>{const n=svg('text',{x,y,'text-anchor':'middle',fill:'var(--tm-accent)','font-size':size,'font-family':'sans-serif'});n.textContent=t;s.append(n);};
    if(kind==='lambda'){text(55,33,'λx.f(x)',21);path('M19 55 H92 L86 50 M92 55 L86 60','var(--tm-accent)');text(55,75,'f',12);}
    else if(kind==='threshold'){dot(9,18);dot(9,60);path('M14 18 L49 39 M14 60 L49 39');s.append(svg('circle',{cx:61,cy:39,r:13,stroke:'var(--tm-accent)','stroke-width':2}));text(61,44,'Σ',16);path('M75 39 H105 L99 34 M105 39 L99 44','var(--tm-accent)');path('M83 57 H91 V49 H102','var(--tm-accent)');}
    else if(kind==='gradient'){for(const[x,y]of [[12,20],[12,52],[55,10],[55,36],[55,62],[99,36]])dot(x,y,4);for(const y of [20,52])for(const yy of [10,36,62])path(`M12 ${y} L55 ${yy}`);for(const y of [10,36,62])path(`M55 ${y} L99 36`);path('M99 73 H13 L19 67 M13 73 L19 79','var(--tm-accent)',2);text(67,78,'∂L',11);}
    else if(kind==='tape'){for(let i=0;i<4;i++){box(7+i*24,15,24,24,i===1?'var(--tm-accent)':'var(--tm-art-line)');text(19+i*24,32,['1','0','1','…'][i],12);}path('M43 41 V53');box(29,54,29,21);text(43,69,'q');path('M65 64 H101 L96 59 M101 64 L96 69','var(--tm-accent)');}
    else if(kind==='conv'){for(let i=0;i<4;i++)box(7+i*20,15+i*5,15,49-i*9,i===0?'var(--tm-accent)':'var(--tm-art-line)');path('M88 39 H102');dot(103,24,3);dot(103,54,3);path('M91 39 L103 24 M91 39 L103 54');}
    else if(kind==='attention'){for(let i=0;i<3;i++){box(7+i*35,6,28,20);text(21+i*35,20,['Q','K','V'][i],11);}path('M21 28 L56 38 M56 28 V38 M91 28 L56 38');for(let r=0;r<3;r++)for(let c=0;c<4;c++)box(24+c*17,43+r*10,13,7,r===c?'var(--tm-accent)':'var(--tm-art-line)',r===c?'var(--tm-accent)':'none');}
    else if(kind==='memory'){path('M3 22 H108 L102 17 M108 22 L102 27','var(--tm-accent)',2);box(44,10,23,24);text(56,27,'c');box(17,53,23,20);text(29,68,'i');box(79,53,23,20);text(91,68,'o');path('M29 51 V40 H55 V35 M91 24 V51');}
    else if(kind==='graph'){for(const[a,b,c,d]of [[20,18,55,10],[20,18,14,61],[20,18,60,44],[55,10,95,25],[60,44,95,25],[60,44,88,68],[14,61,60,44]])path(`M${a} ${b} L${c} ${d}`);for(const[x,y]of [[20,18],[55,10],[14,61],[60,44],[95,25],[88,68]])dot(x,y,5);}
    else if(kind==='logic'){box(5,9,37,23);box(69,9,37,23);text(23,25,'A∨B',11);text(88,25,'¬B',12);path('M23 35 L56 53 L88 35');box(41,53,30,23);text(56,69,'A',13);}
    else if(kind==='evolution'){box(7,8,32,23);text(23,25,'code',10);box(72,8,32,23);text(88,25,'test',10);box(36,51,40,23);text(56,68,'keep',10);path('M41 19 H68 L63 14 M68 19 L63 24 M88 34 V62 H79 M32 62 H23 V34','var(--tm-accent)',2);}
    else if(kind==='world-model'){box(3,8,29,25);box(7,4,29,25);dot(16,20,3);box(76,4,29,25);text(91,21,'z',13);path('M39 16 H71 L66 11 M71 16 L66 21');box(7,50,29,24);text(22,67,'a',12);box(76,50,29,24);text(91,67,'goal',9);path('M36 62 H70 L65 57 M70 62 L65 67 M91 32 V46','var(--tm-accent)',2);}
    else if(kind==='world-action'){box(3,8,25,23);dot(12,22,3);box(3,49,25,23);text(16,65,'a',12);box(42,22,29,37);text(57,45,'DiT',10);path('M29 20 H35 V33 H39 M29 61 H35 V49 H39');box(84,6,25,24);path('M92 12 L101 18 L92 24 Z','var(--tm-accent)',1.5);path('M73 33 H78 V18 H82 M73 49 H78 V62 H84 M87 73 V66 L97 59 L91 51 M83 74 H105','var(--tm-accent)',2);dot(87,66,3);dot(97,59,3);dot(91,51,2);}
    else if(kind==='multirate'){for(let row=0;row<3;row++){const y=9+row*25;box(3,y,24,18);text(15,y+13,['M₁','M₂','M₃'][row],10);path(`M31 ${y+9} H108`);for(let i=0;i<8;i++)if(i%[1,2,4][row]===0)dot(37+i*9,y+9,3.2);}path('M15 28 V32 M15 53 V57','var(--tm-accent)',1.5);}
    else if(kind==='reward'){for(let i=0;i<3;i++){box(5,5+i*24,22,18);text(16,18+i*24,['A','B','C'][i],10);}text(61,19,'A > B',11);path('M32 42 H63');s.append(svg('circle',{cx:87,cy:42,r:13,stroke:'var(--tm-accent)','stroke-width':2}));text(87,47,'r',14);path('M87 57 V71 H49 L54 66 M49 71 L54 76');}
    else {const layers=kind==='hybrid'?[[[9,19],[9,61]],[[41,40]],[[84,20],[84,60]]]:[[[10,20],[10,60]],[[52,10],[52,40],[52,70]],[[100,40]]];for(let i=0;i<layers.length-1;i++)for(const a of layers[i])for(const b of layers[i+1])path(`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`);for(const layer of layers)for(const[x,y]of layer)dot(x,y,4);if(kind==='hybrid'){box(74,7,25,26);box(74,47,25,26);text(87,25,'p',12);text(87,65,'q',12);}}
    return s;
  }
  function openNode(row){
    if(state.map==='people'){
      if(config.onOpenPerson)config.onOpenPerson(row.id);else window.dispatchEvent(new CustomEvent('atlas:search-result',{detail:{kind:'person',personId:row.id}}));
    }else if(config.onOpenWork)config.onOpenWork(row);else window.dispatchEvent(new CustomEvent('atlas:open-event',{detail:{id:row.openTarget?.eventId||row.id}}));
  }
  function renderNode(row){
    const b=btn('','tm-node tm-node-'+state.map,()=>openNode(row));b.dataset.themeNode=row.id;b.style.left=row.x+'px';b.style.top=row.y+'px';b.style.width=row.width+'px';b.style.height=row.height+'px';b.dataset.track=row.track||'foundations';
    b.setAttribute('aria-label',(state.map==='people'?'인물 ':'연구 ')+(row.label||row.nameKo||row.name||row.title)+' · '+(row.year||'연도 미상')+' · 상세 카드 열기');
    const visual=el('span','tm-node-visual');
    if(state.map==='people'&&window.AtlasPortraits){const portrait=window.AtlasPortraits.createAvatar({id:row.id,name:row.name||row.label,nameKo:row.nameKo},{className:'tm-node-face',loading:'lazy'});visual.append(portrait);disposers.push(()=>window.AtlasPortraits.clear(portrait));}
    else visual.append(markFor(row));
    const copy=el('span','tm-node-copy');const meta=String(row.year||'연도 미상')+' · '+(state.map==='people'?(row.recordCount||row.works?.length||0)+'개 기록':labels[row.track]||labels.foundations);copy.append(el('span','tm-node-year',meta),el('strong','',state.map==='people'?(row.label||row.nameKo||row.name):displayTitle(row)));
    b.title=[row.year,row.title||row.label,row.summary].filter(Boolean).join(' · ');
    const summary=state.map==='people'?(row.works?.[0]?.title||row.summary||'인물 연구 기록'):row.summary;
    copy.append(el('span','tm-node-summary',summary||'아이디어와 원문 읽기'));
    b.append(visual,copy);return b;
  }
  function showEdge(edge,nodes){
    state.edge=edge.id;const from=nodes.get(edge.fromId||edge.fromPersonId),to=nodes.get(edge.toId||edge.toPersonId);
    const name=n=>n?.label||n?.nameKo||n?.name||n?.title||'';
    const box=ui.edgeDetail;box.replaceChildren();box.hidden=false;
    const top=el('div','tm-edge-detail-top');top.append(el('strong','',(relationLabels[edge.kind]||'연결')+' · '+name(from)+(edge.directed?' → ':' — ')+name(to)),btn('근거 닫기','',()=>{box.hidden=true;state.edge='';ui.stage.querySelectorAll('.tm-edge-hit').forEach(e=>e.classList.remove('selected'));}));box.append(top);
    box.append(el('p','',['cnn-comparison','nlp-comparison'].includes(edge.kind)?'개념·표현·설계의 차이를 함께 읽는 비교선입니다. 직접적인 계승·인용·성능 우열을 뜻하지 않습니다.':['cnn-citation','nlp-citation'].includes(edge.kind)?'후속 원문이 참고하거나 사용한다고 밝힌 아이디어를 연결합니다. 전체 방법이 그대로 계승되었다는 뜻은 아닙니다.':edge.kind==='related'?'기존 연구 카드에 함께 읽을 자료로 등록된 연결입니다. 직접 영향이나 구조 계승을 자동으로 뜻하지 않습니다.':'프로젝트에 출처와 함께 기록된 인물 관계입니다. 대표 연구 연도와 이 관계가 맺어진 시기는 다를 수 있습니다.'));
    const seen=new Set();for(const item of edge.evidence||[]){const detail=[item.period,item.description].filter(Boolean).join(' · ');if(detail&&!seen.has(detail)){seen.add(detail);box.append(el('p','tm-edge-evidence',detail));}}
    const sources=edge.sources||[];for(const s of sources){if(!/^https?:\/\//i.test(s.url||''))continue;const a=el('a','',s.title||'관계 원문');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';box.append(a);}
    if(!sources.length&&edge.kind==='related')box.append(el('p','', '양쪽 연구 카드를 열어 관련 자료와 원문을 함께 확인하세요.'));
    ui.stage.querySelectorAll('.tm-edge-hit').forEach(e=>e.classList.toggle('selected',e.dataset.edge===edge.id));
  }
  function drawEdges(placed,edges){
    const map=new Map(placed.nodes.map(n=>[n.id,n]));const layer=svg('svg',{class:'tm-lines',width:placed.width,height:placed.height,'aria-label':state.map==='people'?'인물 관계선':structureTheme()?'표현·모델의 설계 연결선':'함께 읽을 연구 연결선',role:'group'});
    const defs=svg('defs');for(const kind of Object.keys(relationColors)){const marker=svg('marker',{id:'tm-arrow-'+kind,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});marker.append(svg('path',{d:'M0 1 L9 5 L0 9 Z',fill:relationColors[kind]}));defs.append(marker);}layer.append(defs);
    let shown=0;
    for(const edge of edges){
      const a=map.get(edge.fromId||edge.fromPersonId),b=map.get(edge.toId||edge.toPersonId);if(!a||!b)continue;
      const kind=edge.kind||'related',color=relationColors[kind]||'var(--tm-art-line)';let points;
      if(a.x===b.x){const channel=a.x+a.width+12+(shown%3)*4;points=`${a.x+a.width},${a.y+a.height/2} ${channel},${a.y+a.height/2} ${channel},${b.y+b.height/2} ${b.x+b.width},${b.y+b.height/2}`;}
      else{const right=b.x>a.x,channel=right?a.x+a.width+14:a.x-14,ex=b.x+b.width/2,ey=b.y-13;points=`${right?a.x+a.width:a.x},${a.y+a.height/2} ${channel},${a.y+a.height/2} ${channel},${ey} ${ex},${ey} ${ex},${b.y}`;}
      const visible=svg('polyline',{points,fill:'none',stroke:color,'stroke-width':1.6,'stroke-linejoin':'round',class:'tm-edge-line'});
      if(edge.directed)visible.setAttribute('marker-end','url(#tm-arrow-'+kind+')');if(['influence','related','cnn-comparison','nlp-comparison'].includes(kind))visible.setAttribute('stroke-dasharray','5 5');
      const hit=svg('polyline',{points,fill:'none',stroke:'transparent','stroke-width':14,'vector-effect':'non-scaling-stroke',class:'tm-edge-hit',tabindex:0,role:'button','aria-label':(relationLabels[kind]||'연결')+': '+(a.label||a.title||a.name)+' '+(edge.directed?'→':'—')+' '+(b.label||b.title||b.name)+' · 근거 보기'});hit.dataset.edge=edge.id;
      const choose=()=>showEdge(edge,map);hit.addEventListener('click',choose);hit.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});
      layer.append(visible,hit);shown++;
    }return {layer,shown};
  }
  function selectStructure(row,write=true,reveal=false){
    state.selectedModel=row?.id||'';
    ui.stage.querySelectorAll('.tm-structure-node').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.themeNode===state.selectedModel)));
    structureTheme()?.view()?.inspector(ui.structureInspector,row,{onOpenWork:target=>config.onOpenWork?.(target)});
    if(write)updateRoute();
    if(reveal&&row&&matchMedia('(max-width:850px)').matches)ui.structureInspector.scrollIntoView({block:'start',behavior:'instant'});
  }
  function render(){
    if(!ui)return;
    const core=window.AtlasThemeMapCore;model=core.build({...read(),filters:filters()});renderGallery();
    const isGallery=state.map==='gallery';ui.gallery.hidden=!isGallery;ui.panel.hidden=isGallery;
    config.root.dataset.map=state.map;
    if(isGallery)return;
    const selectedTheme=structureTheme(),isStructure=!!selectedTheme;ui.workspace.classList.toggle('is-structure',isStructure);ui.structureInspector.hidden=!isStructure;ui.structureInspector.setAttribute('aria-label',selectedTheme?.selection||'선택한 모델·표현');
    ui.panelHeading.textContent=state.map==='people'?'연구로 연결된 인물들':isStructure?selectedTheme.title:'AI 기술의 주요 연구와 변화';
    ui.intro.textContent=state.map==='people'?'얼굴과 대표 연구 연도를 따라가며 인물 관계를 읽습니다. 인물을 누르면 기존 인물 카드가 열립니다.':isStructure?'항목을 선택하면 표현·구조를 비교하고, 연결된 상세 카드와 원문을 확인합니다.':'기호와 작은 구조도에서 아이디어의 차이를 찾습니다. 연구를 누르면 기존 원문·시각화 카드가 열립니다.';
    disposers.forEach(fn=>fn());disposers=[];ui.stage.replaceChildren();ui.credits.replaceChildren();ui.edgeDetail.hidden=true;
    const invalid=state.fromYear&&state.toYear&&Number(state.fromYear)>Number(state.toYear);
    ui.validation.textContent=invalid?'시작 연도를 끝 연도보다 작게 입력해 주세요.':'';ui.validation.hidden=!invalid;ui.from.setCustomValidity(invalid?'시작 연도를 끝 연도보다 작게 입력해 주세요.':'');
    const catalogue=isStructure?selectedTheme.view()?.build({technology:model.allTechnology,filters:filters()}):null;
    let rows=invalid?[]:(isStructure?catalogue?.rows:state.map==='people'?model.people:model.technology)||[];
    const placed=core.layout(rows,isStructure?{columns:4,width:1128,cardWidth:252,cardHeight:140,gapX:28,gapY:24,paddingX:18,paddingY:14,eraHeader:34,eraSize:20,...(state.map==='nlp'?{groupBy:'category',groupOrder:['foundations','representation','sequence','transformer'],groupLabels:window.AtlasNlpView.categories}:{})}:{columns:6,width:1640,cardWidth:244,cardHeight:100,gapX:28,gapY:24,paddingX:18,paddingY:14,eraHeader:34});
    ui.stage.style.width=placed.width+'px';ui.stage.style.height=placed.height+'px';ui.empty.hidden=!!rows.length;ui.scroll.hidden=!rows.length;
    ui.bounds={width:placed.width,height:placed.height};
    for(const era of placed.eras){const band=el('div','tm-era-band');band.style.top=era.y+'px';band.style.height=era.height+'px';band.append(el('span','tm-era-label',era.label));ui.stage.append(band);}
    const edges=isStructure?(catalogue?.edges||[]):state.map==='people'?(model.relations||[]):(model.technologyRelations||[]);const result=drawEdges(placed,edges);ui.stage.append(result.layer);
    for(const row of placed.nodes)ui.stage.append(isStructure?selectedTheme.view().renderNode(row,{selected:row.id===state.selectedModel,onSelect:selected=>selectStructure(selected,true,true)}):renderNode(row));
    if(isStructure)selectStructure(rows.find(row=>row.id===state.selectedModel)||rows.find(row=>row.id===selectedTheme.defaultId)||rows.find(row=>selectedTheme.defaultTarget&&row.targetId===selectedTheme.defaultTarget)||rows[0],false);
    applyZoom(state.zoom,false,false);
    const noun=state.map==='people'?'명의 인물':isStructure?selectedTheme.countLabel:'개의 연구';ui.status.textContent=rows.length+noun+' · '+result.shown+'개 연결';
    ui.legend.replaceChildren();const legendKinds=isStructure?[state.map+'-citation',state.map+'-comparison']:state.map==='people'?['advisor','collaboration','influence','cofounder','debate','institution']:['related'];
    for(const kind of legendKinds){const entry=el('span','tm-legend-item');entry.style.setProperty('--tm-edge-color',relationColors[kind]);entry.dataset.kind=kind;entry.append(el('i'),document.createTextNode(relationLabels[kind]));ui.legend.append(entry);}
    ui.reading.textContent=state.map==='people'?'현재 등록된 첫 연구 연도로 정렬하고 기간을 고릅니다. 생몰연도나 영향력 순위가 아닙니다. 선은 출처가 있는 관계이며, 사진 촬영 연도와 연구 연도는 다를 수 있습니다.':'선은 기존 카드에 등록된 함께 읽을 연구입니다. 직접 영향·최초 발명·성능 우열을 뜻하지 않습니다. 작은 그림은 개념 요약이며 전체 모델 아키텍처는 상세 카드에서 읽습니다.';
    if(state.map==='cnn')ui.reading.textContent='모델을 선택하면 구조와 핵심 아이디어를 비교합니다. 실선은 원문에 명시된 설계 배경, 점선은 구조 아이디어의 비교입니다. 연도는 화면의 논문 판본을 기준으로 하며 초고·학회 차이는 선택 패널에 표시합니다. 합성곱은 파랑, 풀링·서브샘플링은 회색, 완전연결은 보라로 그렸습니다.';
    if(state.map==='nlp')ui.reading.textContent='함께 쓰인 말·문서 검색의 기초, 단어 벡터, 순차 처리, Transformer의 네 갈래 안에서 연도순으로 배치했습니다. 실선은 원문이 밝힌 참고 배경, 점선은 개념 비교입니다. 분포 가설은 표현을 바라보는 관점이며, VSM·단어 임베딩·문맥 표현을 같은 알고리즘으로 보지 않습니다.';
    ui.eras.querySelectorAll('button').forEach(b=>{const on=b.dataset.from===String(state.fromYear)&&b.dataset.to===String(state.toYear);b.setAttribute('aria-pressed',String(on));});
    if(state.map==='people'&&window.AtlasPortraits){
      const used=rows.filter(r=>window.AtlasPortraits.resolve({id:r.id,name:r.name,nameKo:r.nameKo}));
      if(used.length){const details=el('details');details.append(el('summary','', '이 지도에 표시한 사진 출처 '+used.length+'건'));for(const r of used)window.AtlasPortraits.appendCredit(details,{id:r.id,name:r.name,nameKo:r.nameKo});ui.credits.append(details);}
    }
  }
  window.AtlasThemeMaps=Object.freeze({init,show:()=>{state.active=true;if(!config)init();if(config){sync();render();}},hide:()=>{state.active=false;},render,refresh:render,openRoute,updateRoute,get state(){return {...state};},get model(){return model;}});
})();

/* Executable, authored program candidates illustrate external evaluation and selection.
 * No Gemini call, arbitrary-code evaluator, original search or model training is run. */
(function(){
  'use strict';
  const core=window.AtlasAlphaEvolveCore;
  if(!core)throw new Error('Load AlphaEvolve candidate execution before its view.');
  const paper='https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/AlphaEvolve.pdf';
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n;};
  const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
  const percent=v=>(100*v).toFixed(1).replace(/\.0$/,'')+'%';
  const candidate=id=>core.candidates.find(c=>c.id===id);
  const suite=id=>core.suites.find(s=>s.id===id);
  const phases=[
    {id:'problem',name:'문제·검사기 정하기',short:'사람이 정하는 목표',icon:'target',heading:'무엇이 맞고, 무엇이 더 좋은가?',body:'사람이 문제와 초기 프로그램을 주고, 후보를 실행해 평가할 기준을 정한다. 정답을 유지하며 실행 비용을 줄일지, 주어진 조건을 만족하는 새 구성을 찾을지부터 분명해야 한다.',signal:'초기 프로그램 + 평가 코드 + 문제의 조건',boundary:'검사기가 빠뜨린 조건까지 자동으로 보장되는 것은 아니다.'},
    {id:'context',name:'이전 결과 모으기',short:'다음 제안의 재료',icon:'pages',heading:'이전 프로그램과 실패 이유도 다음 입력이 된다',body:'프로그램 보관소에서 고칠 프로그램과 참고할 다른 후보를 가져온다. 점수, 이전 시도와 문제 설명을 함께 넣어 모델이 다음 수정안을 제안할 문맥을 만든다.',signal:'부모 프로그램 + 참고 후보 + 실행 피드백',boundary:'한 개의 최고점 프로그램만 반복하는 것과 다르다. 원문은 다양한 후보를 보존하고 샘플링한다.'},
    {id:'propose',name:'Gemini가 코드 제안',short:'새 후보를 만드는 부분',icon:'code',heading:'정답을 말하는 대신, 실행할 프로그램을 고친다',body:'언어모델은 문맥을 읽고 프로그램의 변경안을 제안한다. 원문의 AlphaEvolve는 여러 함수를 포함하는 코드도 바꿀 수 있다. 말로 그럴듯한 이유를 적었다고 바로 좋은 프로그램으로 인정하지 않는다.',signal:'프로그램 변경안 → 실행 가능한 후보',boundary:'이 화면에서는 직접 작성한 후보를 고른다. Gemini 호출이나 새 코드 생성은 실행하지 않는다.'},
    {id:'evaluate',name:'실행해 검사하기',short:'맞음과 비용을 따로 확인',icon:'check',heading:'실행 결과가 맞는지 확인한 뒤, 개선 정도를 잰다',body:'후보를 실행하고 정답·제약 조건을 검사한다. 그다음 시간이나 자원 등 정해 둔 지표를 평가한다. 원문에서는 저렴한 검사부터 수행하는 평가 단계를 구성할 수 있다.',signal:'출력·검사 결과 + 성능 점수 + 오류 정보',boundary:'여기서 재는 비용은 곱셈 연산 횟수다. 실제 실행 시간이나 원논문의 속도 향상 수치가 아니다.'},
    {id:'store',name:'결과를 보관하기',short:'다음 탐색으로 되돌리기',icon:'database',heading:'좋은 결과와 다양한 아이디어를 다음 탐색에 재사용한다',body:'실행 결과와 평가 정보를 프로그램에 붙여 보관한다. 보관된 후보가 다음 프롬프트의 재료가 되며, 생성과 평가가 다시 반복된다. 코드 수준의 탐색이며 매 반복마다 신경망 가중치를 학습하는 절차가 아니다.',signal:'프로그램 + 점수 + 피드백 → 다음 후보의 문맥',boundary:'아래 보관 체험은 세 후보의 검사 통과 여부와 최소 연산 수만 비교한다. 원문의 다양성 보존·섬 기반 탐색 전체를 구현하지 않는다.'}
  ];
  function icon(kind){
    const s=svg('svg',{viewBox:'0 0 32 32','aria-hidden':'true',focusable:'false'});
    const p=d=>s.append(svg('path',{d}));
    if(kind==='target'){s.append(svg('circle',{cx:16,cy:16,r:11}),svg('circle',{cx:16,cy:16,r:5}));p('M16 2 V8 M16 24 V30 M2 16 H8 M24 16 H30');}
    else if(kind==='pages'){p('M9 8 H26 V28 H9 Z M5 24 H3 V3 H21 V5 M13 13 H22 M13 18 H22 M13 23 H19');}
    else if(kind==='code'){p('M11 8 L3 16 L11 24 M21 8 L29 16 L21 24 M19 4 L13 28');}
    else if(kind==='check'){p('M5 5 H27 V27 H5 Z M10 16 L14 20 L23 11');}
    else {s.append(svg('ellipse',{cx:16,cy:7,rx:11,ry:4}));p('M5 7 V25 C5 30 27 30 27 25 V7 M5 16 C5 21 27 21 27 16');}
    return s;
  }
  function source(){const box=el('p','ae-source'),a=el('a','','Novikov 외 · 원논문 Fig.1·2와 §2 ↗');a.href=paper+'#page=3';a.target='_blank';a.rel='noopener noreferrer';box.append(a,document.createTextNode(' · 흐름을 다시 그린 자체 도식'));return box;}
  window.AtlasVisuals.register('alphaevolve-search',{mount(host,options={}){
    let view='cycle',phase='propose',selected='reuse',tests='broad',inspect=2,history=[],round=null,notice='',disposed=false;
    const root=el('div','alphaevolve-search');host.append(root);
    function button(label,key,action,cls=''){
      const b=el('button',cls,label);b.type='button';b.dataset.aeFocus=key;
      b.addEventListener('click',()=>{const focused=document.activeElement===b;action();if(focused&&!b.isConnected){const replacement=[...root.querySelectorAll('[data-ae-focus]')].find(n=>n.dataset.aeFocus===key&&!n.disabled),fallback=root.querySelector('[data-ae-focus="'+(key==='run'?'reset':'view-'+view)+'"]');(replacement||fallback||root.querySelector('[data-ae-focus="reset"]'))?.focus({preventScroll:true});}});return b;
    }
    function reset(){selected='reuse';tests='broad';inspect=2;history=[];round=null;notice='후보와 검사 조건을 처음 상태로 돌렸습니다.';}
    function chooseCandidates(hostNode){
      const group=el('fieldset','ae-candidates');group.append(el('legend','','직접 작성한 프로그램 후보'));
      const choices=el('div','ae-choice-row');
      for(const c of core.candidates){const b=button(c.label,'candidate-'+c.id,()=>{selected=c.id;notice='비교할 후보를 바꿨습니다. 실행 버튼을 눌러 현재 검사 조건으로 평가하세요.';render();});b.setAttribute('aria-pressed',String(selected===c.id));choices.append(b);}group.append(choices);hostNode.append(group);
    }
    function chooseSuites(hostNode){
      const group=el('fieldset','ae-test-choices');group.append(el('legend','','후보를 검사할 입력'));
      const choices=el('div','ae-choice-row');
      for(const s of core.suites){const b=button(s.label,'suite-'+s.id,()=>{tests=s.id;history=[];round=null;notice='검사 조건을 바꾸어 보관 기록을 새로 시작했습니다.';render();});b.setAttribute('aria-pressed',String(tests===s.id));choices.append(b);}group.append(choices,el('p','ae-small','검사 입력: '+suite(tests).inputs.join(', ')+'. 조건이 바뀌면 같은 후보를 다시 평가합니다.'));hostNode.append(group);
    }
    function codePanel(c,title){
      const section=el('section','ae-code-panel');section.append(el('span','ae-eyebrow',title),el('h5','',c.label));
      const code=el('pre','ae-code');for(const[line,i]of c.code.map((line,i)=>[line,i])){const row=el('span','ae-code-line');row.append(el('i','',i+1),el('code','',line));code.append(row);}section.append(code,el('p','ae-small',c.description));return section;
    }
    function metrics(items){const wrap=el('div','ae-metrics');for(const[label,value,note]of items){const m=el('div','ae-metric');m.append(el('span','',label),el('strong','',value));if(note)m.append(el('small','',note));wrap.append(m);}return wrap;}
    function task(){
      const box=el('div','ae-task');box.append(el('div','ae-task-mark','x⁴'),el('div','ae-task-copy'));
      box.lastChild.append(el('h4','','같은 x⁴을, 곱셈을 덜 쓰고 계산할 수 있을까?'),el('p','','x⁴은 x를 네 번 곱한 값이다. x=2이면 답은 16이다. 입력에서 맞는 답을 내는지 먼저 검사하고, 통과한 후보끼리 곱셈 횟수를 비교한다.'));return box;
    }
    function tracePanel(id,label){
      const row=core.evaluate(id,'broad').rows.find(r=>r.input===inspect);
      const panel=el('section','ae-trace');panel.append(el('h5','',label),el('p','ae-trace-input','입력 x = '+inspect));
      const chain=el('ol','ae-trace-chain');
      for(const step of row.trace){const li=el('li'),operation=el('span','ae-operation');operation.append(el('small','',step.id+' = '+step.inputs.join(' × ')),el('span','',step.operands.join(' × ')));li.append(operation,el('span','ae-equals','='),el('strong','',step.value));chain.append(li);}panel.append(chain,el('p','ae-trace-result',(row.passed?'기대값과 일치':'기대값과 다름')+' · 결과 '+row.actual+' / 기대값 '+row.expected));panel.dataset.aeTrace=id;return panel;
    }
    function traceComparison(){
      const section=el('section','ae-execution');const title=el('div','ae-section-top');title.append(el('h5','','어떤 중간값을 다시 썼는지 보기'));
      const inputs=el('div','ae-inputs');inputs.setAttribute('role','group');inputs.setAttribute('aria-label','연산을 추적할 입력 x');
      for(const x of[-2,-1,0,1,2]){const b=button('x = '+x,'inspect-'+x,()=>{inspect=x;render();});b.setAttribute('aria-pressed',String(inspect===x));inputs.append(b);}title.append(inputs);section.append(title);
      const pair=el('div','ae-trace-pair');pair.append(tracePanel('seed','기준 프로그램'),tracePanel(selected,'선택한 후보'));section.append(pair,el('p','ae-small','연산 의존 관계를 읽기 쉽게 펼친 자체 그림입니다. 위의 코드를 임의로 실행하는 대신, 정해 둔 연산 노드를 계산합니다.'));return section;
    }
    function evaluationTable(result){
      const wrap=el('div','ae-table-view');wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','후보의 입력별 실행 결과 · 안에서 가로로 이동');
      const t=el('table'),caption=el('caption','','현재 검사기에 지정한 입력만 판정합니다.'),head=el('thead'),tr=el('tr');
      for(const label of['입력 x','기대값 x⁴','후보 출력','곱셈','검사 결과']){const th=el('th','',label);th.scope='col';tr.append(th);}head.append(tr);t.append(caption,head);const body=el('tbody');
      for(const row of result.rows){const line=el('tr');line.dataset.aePassed=String(row.passed);const input=el('th','',row.input);input.scope='row';line.append(input,el('td','',row.expected),el('td','',row.actual),el('td','',row.multiplications+'회'),el('td','ae-verdict',row.passed?'일치':'불일치'));body.append(line);}t.append(body);wrap.append(t);return wrap;
    }
    function resultMeaning(result){
      const outside=result.counterexample;
      if(!result.passed)return '후보가 검사 입력 중 하나 이상에서 다른 답을 냈다. 곱셈이 적더라도 이 검사 기준에서는 보관 후보로 인정하지 않는다. 정답 검사와 비용 비교를 분리해야 하는 이유다.';
      if(outside&&!outside.passed)return '지정한 입력에서는 모두 맞았지만, x='+outside.input+'에서 출력은 '+outside.actual+'이고 기대값 '+outside.expected+'과 다르다. 좋은 점수는 검사기가 본 범위에서 얻은 결과다. 검사 범위의 빈틈을 잘못된 코드가 통과할 수 있다.';
      return result.candidateId==='reuse'?'x×x로 만든 중간값을 다시 활용해 곱셈 3회를 2회로 줄였다. 이 식은 (x²)²=x⁴이므로 같음을 대수적으로도 확인할 수 있다. 표의 유한 입력 검사를 통과했다는 사실과 식의 성질로 모든 입력에 대해 설명하는 일은 구분한다.':'선택한 검사 입력을 모두 통과했다. 기준 프로그램과 같은 연산 수라면 비용 기준에서 새 개선은 없다. 원문의 탐색은 이런 후보도 다른 속성이나 다양성 기준으로 다룰 수 있다.';
    }
    function resultPanel(){
      if(!round)return el('div','ae-ready','후보와 검사 입력을 고른 뒤 ‘후보 실행·평가’를 누르세요. 출력의 일치 여부와 곱셈 횟수가 함께 표시됩니다.');
      const result=round.latest,comparison=core.compare({beforeId:'seed',afterId:result.candidateId,suiteId:tests});
      const section=el('section','ae-results');section.dataset.aeEvaluation=result.candidateId;section.dataset.aePassed=String(result.passed);
      const top=el('div','ae-result-heading');top.append(el('h5','',candidate(result.candidateId).label+' · 실행 결과'),el('span','ae-badge '+(result.passed?'is-pass':'is-fail'),result.passed?'지정한 검사 통과':'지정한 검사에서 탈락'));section.append(top);
      section.append(metrics([['기준 프로그램',comparison.before.cost+'회','곱셈 연산 수'],['실행한 후보',result.cost+'회','통과 여부와 별도로 센 비용'],['현재 보관 후보 중 최소',round.best.cost+'회',candidate(round.best.candidateId).label]]));
      const costChange=comparison.validImprovement?'선택한 검사 기준에서 곱셈 '+Math.abs(comparison.deltaCost)+'회 감소 · 기준 대비 '+percent(comparison.relativeReduction)+' 적음':result.passed?'기준 프로그램과 곱셈 횟수가 같습니다.':'정답 검사를 통과하지 않아 비용 개선 후보로 인정하지 않습니다.';
      section.append(el('p','ae-cost-change',costChange));
      const meaning=el('div','ae-meaning');meaning.append(el('strong','','결과를 이렇게 읽습니다'),el('p','',resultMeaning(result)));section.append(evaluationTable(result),meaning);
      const counter=result.counterexample;if(result.passed&&counter&&!counter.passed){const warning=el('div','ae-counterexample');warning.append(el('strong','','검사 밖의 입력에서 발견한 반례'),el('p','','x='+counter.input+' → 기대값 '+counter.expected+' / 후보 출력 '+counter.actual),el('p','ae-small','이 반례는 현재 검사 입력에 포함되지 않아 합격 판정에 반영되지 않았습니다. ‘여러 입력 검사’로 바꾸어 같은 후보를 다시 실행해 보세요.'));section.append(warning);}
      return section;
    }
    function database(){
      const state=round||core.runRound({history:[],candidateId:'seed',suiteId:tests});
      const section=el('section','ae-database');section.append(el('h5','','검사 결과를 다음 비교의 재료로 남기기'));
      const list=el('div','ae-database-list');
      for(const item of state.database){const card=el('div','ae-db-card'+(item.candidateId===state.best.candidateId?' is-best':''));card.append(el('strong','',candidate(item.candidateId).label),el('span','',item.cost+'회 · 지정한 검사 통과'));if(item.candidateId===state.best.candidateId)card.append(el('small','','현재 최소 연산 수'));list.append(card);}section.append(list);
      const counter=state.best.counterexample;
      if(counter&&!counter.passed){const warning=el('div','ae-db-warning');warning.append(el('strong','','현재 최소 연산 후보도 검사 밖에서는 실패합니다'),el('p','',candidate(state.best.candidateId).label+'는 현재 검사 입력을 통과해 보관되어 있습니다. 하지만 x='+counter.input+'에서 출력 '+counter.actual+' / 기대값 '+counter.expected+'로 다릅니다. 다른 후보를 실행해도 이 보관 후보의 반례는 사라지지 않습니다.'));section.append(warning);}
      if(round){const log=el('ol','ae-history');for(const item of history.slice(-6))log.append(el('li','',candidate(item.candidateId).label+' · '+(item.passed?'검사 통과, 보관 대상':'검사 실패, 보관 대상에서 제외')+' · 곱셈 '+item.cost+'회'));section.append(log);}
      section.append(el('p','ae-small','이 체험의 보관 목록은 세 후보의 검사 결과를 비교합니다. 원문 AlphaEvolve의 다중 지표·다양성 보존과 프로그램 샘플링을 대체하는 구현은 아닙니다.'));return section;
    }
    function cycle(){
      const section=el('section','ae-cycle');section.append(el('p','ae-overview-intro','프로그램을 만들어 끝내지 않고, 실행에서 얻은 결과를 다음 제안에 다시 넣는다. 각 단계를 눌러 신경망과 실행·탐색이 맡은 일을 구분해 보세요.'));
      const flow=el('div','ae-cycle-flow');flow.setAttribute('role','group');flow.setAttribute('aria-label','AlphaEvolve의 생성·평가·보관 순환');
      phases.forEach((p,i)=>{const b=button('', 'phase-'+p.id,()=>{phase=p.id;render();},'ae-phase');b.setAttribute('aria-pressed',String(phase===p.id));b.append(el('span','ae-phase-number','0'+(i+1)),icon(p.icon),el('strong','',p.name),el('small','',p.short));flow.append(b);});section.append(flow,el('p','ae-loop-return','보관한 프로그램·실행 피드백  ↶  다음 후보를 만들 문맥으로'));
      const p=phases.find(p=>p.id===phase),detail=el('div','ae-phase-detail');detail.dataset.aePhase=p.id;detail.append(el('span','ae-eyebrow',p.short),el('h4','',p.heading),el('p','',p.body),el('div','ae-signal',p.signal),el('p','ae-small',p.boundary));section.append(detail,source());
      const cards=el('div','ae-role-pair');const human=el('div');human.append(el('h5','','사람이 정하는 것'),el('p','','문제, 초기 코드, 실행 환경, 맞음·비용의 평가 기준'));const agent=el('div');agent.append(el('h5','','탐색이 바꾸는 것'),el('p','','그 기준 안에서 실행할 프로그램의 내용과, 다음에 참고할 후보'));cards.append(human,agent);section.append(cards);
      const next=button('세 프로그램을 직접 실행해 보기 →','go-work',()=>{view='work';render();},'ae-primary');section.append(next);return section;
    }
    function work(){
      const section=el('section','ae-work');section.append(task());const controls=el('div','ae-control-pair');chooseCandidates(controls);chooseSuites(controls);section.append(controls);
      const pair=el('div','ae-code-pair');pair.append(codePanel(candidate('seed'),'변경 전 · 초기 프로그램'),codePanel(candidate(selected),'비교할 변경안 · 직접 작성한 후보'));section.append(pair,traceComparison());
      const actions=el('div','ae-actions');const run=button('후보 실행·평가','run',()=>{round=core.runRound({history,candidateId:selected,suiteId:tests});history=round.history;notice=candidate(selected).label+'를 실행했습니다. '+(round.latest.passed?'지정한 검사를 통과했습니다.':'지정한 검사에서 탈락했습니다.');render();},'ae-primary');run.disabled=history.length>=12;actions.append(run,button('처음 상태로','reset',()=>{reset();render();}));section.append(actions,el('p','ae-small','실행 '+history.length+' / 12회 · 직접 작성한 후보를 고정된 계산기로 실행합니다. Gemini의 코드 생성이나 AlphaEvolve의 실제 탐색 결과가 아닙니다.'),resultPanel(),database());return section;
    }
    function testComparison(result,title){
      const box=el('section','ae-test-card'+(result.passed?' is-pass':' is-fail'));box.append(el('span','ae-eyebrow',title),el('h5','',suite(result.suiteId).inputs.map(v=>'x='+v).join(', ')),el('p','ae-big-verdict',result.passed?'지정한 검사 통과':'지정한 검사에서 탈락'),el('p','ae-small',result.rows.filter(r=>r.passed).length+' / '+result.rows.length+'개 입력 일치 · 곱셈 '+result.cost+'회'));
      const outputs=el('div','ae-test-outputs');for(const row of result.rows){const item=el('div',row.passed?'':'is-fail');item.append(el('span','','x='+row.input),el('strong','',row.actual),el('small','',row.passed?'기대값과 일치':'기대값 '+row.expected+'과 다름'));outputs.append(item);}box.append(outputs);return box;
    }
    function criteria(){
      const section=el('section','ae-criteria');section.append(task(),el('h4','','곱셈이 적은 코드가 틀린 답을 낸다면?'),el('p','','같은 후보를 두 검사기에 넣어 비교합니다. x=0, 1에서는 x²과 x⁴의 값이 같다. 이 입력만 검사하면 잘못된 x² 후보도 통과할 수 있다.'));
      chooseCandidates(section);const reveal=button('x² 후보로 검사기의 빈틈 보기','show-gap',()=>{selected='square';notice='x² 후보를 두 검사 조건에서 비교합니다.';render();},'ae-gap-button');section.append(reveal);
      const weak=core.evaluate(selected,'weak'),broad=core.evaluate(selected,'broad'),pair=el('div','ae-test-pair');pair.append(testComparison(weak,'검사 A · 0과 1만 확인'),testComparison(broad,'검사 B · 음수와 2도 확인'));section.append(pair);
      const explanation=el('div','ae-meaning');explanation.append(el('strong','','검사 기준이, 탐색이 찾는 결과를 바꾼다'),el('p','',selected==='square'?'검사 A에서 x² 후보는 두 입력을 통과하고 곱셈도 1회여서 좋은 후보처럼 보인다. 검사 B에서는 x=−2와 x=2의 답이 틀려 탈락한다. 같은 코드의 판정이 달라진 원인은 코드가 아니라 검사 입력이다.':'이 후보는 두 검사 조건에서 같은 판정을 받는다. ‘x² 후보로 검사기의 빈틈 보기’를 누르면 약한 검사에서 놓치는 실패를 비교할 수 있다.'));section.append(explanation);
      const boundary=el('div','ae-boundary');boundary.append(el('h5','','입력을 늘리는 것과 모든 입력을 증명하는 것은 다르다'),el('p','','여러 입력에서 통과해도 유한한 검사만으로 모든 입력의 정답을 증명한 것은 아니다. AlphaEvolve의 평가 결과도 사람이 만든 검사기·지표·실행 환경의 조건 안에서 읽어야 한다. 형식 증명이 필요한 문제라면 그 증명과 검증 절차를 따로 구성해야 한다.'));section.append(boundary,button('현재 후보로 실행 화면 돌아가기 →','return-work',()=>{view='work';render();},'ae-primary'));return section;
    }
    function render(){
      if(disposed)return;root.replaceChildren();Object.assign(root.dataset,{aeView:view,aeCandidate:selected,aeSuite:tests,aeRuns:String(history.length),aeBest:round?.best.candidateId||'seed'});
      const header=el('header','ae-heading');header.append(el('span','ae-eyebrow','PROGRAM → EXECUTION → FEEDBACK'),el('h4','','실행 결과를 되돌려, 더 나은 프로그램을 찾는다'),el('p','','언어모델의 제안과 프로그램의 실제 평가를 연결하는 것이 핵심이다. 후보가 무엇을 바꾸고, 검사에서 무엇이 확인되는지 함께 살펴보세요.'));root.append(header);
      const tabs=el('div','ae-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','AlphaEvolve 살펴보기');for(const[id,label]of[['cycle','01 프로그램을 개선하는 순환'],['work','02 후보를 실행해 비교'],['criteria','03 검사 조건의 영향']]){const b=button(label,'view-'+id,()=>{view=id;notice='';render();});b.setAttribute('aria-pressed',String(view===id));tabs.append(b);}root.append(tabs,view==='cycle'?cycle():view==='work'?work():criteria());
      const live=el('p','ae-live');live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.textContent=notice;root.append(live);
      root.append(el('p','ae-scope','범위: 프로그램 세 개의 정해진 연산을 실제 계산하고 검사합니다. 원논문의 Gemini 앙상블, 코드 변경 생성, 분산 실행, 프로그램 다양성 탐색이나 Google 인프라 실험은 실행하지 않습니다.'));
    }
    render();return()=>{disposed=true;root.remove();};
  }});
})();

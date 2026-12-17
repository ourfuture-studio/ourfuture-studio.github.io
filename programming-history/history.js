'use strict';
const $=id=>document.getElementById(id);
const {records,photos,photoLinks}=window.HISTORY_DATA;
const escapeMap={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>escapeMap[c]);
const fold=v=>String(v).toLowerCase().normalize('NFC').replace(/[\s_-]/g,'');
const byID=Object.fromEntries(records.map(r=>[r.id,r]));
const people=new Map(),all=[];
const categories=['기초·기계','과학·수치','AI·논리','업무·데이터','시스템','교육·설계','웹·서비스','모바일·앱'];
const kindName=k=>/개발|구상|설계|제안|이론|연구|실험/.test(k)?'구상·개발':/보고서|문헌|논문|출판|표준|매뉴얼|회의|발행|서지|특허/.test(k)?'문헌·표준':/활용|채택|시연|실행|적용|교육|도입/.test(k)?'활용·시연':/구현|개선|이식|완성|전환/.test(k)?'구현·이식':'발표·출시 등';
const modes=['timeline','years','people','map','uses'];
const highlights={'manchester-baby':1948,fortran:1957,algol:1960,simula:1967,basic:1964,pascal:1970,sql:1974,prolog:1972,c:1973,matlab:1984,cpp:1983,haskell:1990,python:1991,java:1995,ruby:1995,php:1995,scala:2004,go:2009,julia:2012,rust:2015,swift:2014,kotlin:2011,powerfx:2021,mojo:2023};
let overview=true;
function lead(e){
 const key=e.r.id+'-'+e.year;
 const main={'fortran-1955':'lois-haibt','c-1972':'ken-thompson','go-2008':'ken-thompson','smalltalk-1978':'dan-ingalls','sql-1973':'donald-chamberlin','sql-1974':'donald-chamberlin','sql-1977':'donald-chamberlin','sql-1983':'donald-chamberlin','prolog-1972':'philippe-roussel','matlab-1983':'jack-little'};
 const query=fold($('query').value);
 return (query.length>1&&!findLang(query)&&e.r.people.find(p=>fold(p[1]+p[2]).includes(query)))||e.r.people.find(p=>p[0]===main[key])||e.r.people[0];
}
for(const r of records){
  for(const p of r.people){
    if(!people.has(p[0]))people.set(p[0],{id:p[0],ko:p[1],en:p[2],roles:[]});
    people.get(p[0]).roles.push({r,p});
  }
  r.events.forEach(([year,kind,text,src],index)=>all.push({r,year,kind,text,src,index,tag:kindName(kind)}));
  r.search=fold([r.name,r.ko,r.id,r.org,r.category,r.problem,r.story,r.use.slice(0,2),r.people.map(p=>p.slice(0,5)),r.id==='turing-machine'?'앨런 튜링':r.id==='fortran'?'포트란':r.id==='sql'?'SEQUEL':''].join(' '));
}
all.sort((a,b)=>a.year-b.year);
const low=all[0].year,high=all.at(-1).year;
const periods=[...new Set(all.map(e=>Math.floor(e.year/10)*10))];
const links={lisp:['매카시의 Lisp 원논문 실습','https://ourfuture-studio.github.io/ai-history/#person=john-mccarthy&work=mccarthy-lisp-1960'],prolog:['규칙과 논리 추론 실습','https://ourfuture-studio.github.io/ai-history/#event=prolog'],'turing-machine':['튜링의 계산 모형','https://ourfuture-studio.github.io/ai-history/#person=alan-turing&work=turing-computable-numbers'],fortran:['CPU가 명령을 실행하는 과정','https://ourfuture-studio.tistory.com/132'],sql:['SQL 실험실','https://ourfuture-studio.github.io/sql/lab.html?episode=E001'],javascript:['폼 제출과 이벤트 실습','https://ourfuture-studio.github.io/web/WEB-T014.html'],python:['Python의 리스트와 참조','https://ourfuture-studio.tistory.com/134']};
const eventByLang=(r,y)=>r.events.findIndex(e=>e[0]===y);
Object.assign(highlights,{hollerith:1890,z3:1941});
const archive={'analytical-engine':'해석기관','turing-machine':'튜링 기계','manchester-baby':'맨체스터 베이비','differential-analyzer':'미분해석기',shannon:'스위치 회로',boole:'불 대수',hollerith:'천공카드 집계기'};
const title=r=>archive[r.id]||r.name;
let mode='timeline',focusID='fortran',currentYear=1954,zoom=window.innerWidth<=490?.8:1,filtered=[],offsets=[],pending=0,drag=null,ignoreClick=false,depth=0;
const getParam=()=>new URLSearchParams(location.hash.slice(1));
const findLang=v=>records.find(r=>v&&[r.id,r.name,r.ko].some(a=>fold(a)===fold(v)));
const options=(id,first,items)=>$(id).innerHTML=`<option value="">${first}</option>`+items.map(x=>`<option value="${esc(x)}">${esc(x)}${id==='periodFilter'?'년대':''}</option>`).join('');
options('category','모든 분야',categories);options('periodFilter','전체 시대',periods);
options('kind','종류 전체',['주제별 첫 기록',...new Set(all.map(e=>e.tag))]);
const external=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
function stamp(r){
  const art=photos['art-'+r.id];
  const glyph={'lisp':'(λ)','sql':'SQL','turing-machine':'T','flow-matic':'FM','simula':'S','algol':'A','pascal':'P','b':'B','a-0':'A0'}[r.id]||r.name.slice(0,2);
  return `<span class="stamp ${r.icon?'':art?'old':'txt'}">${r.icon||art?`<img loading="lazy" alt="" src="${r.icon||art.src}">`:esc(glyph)}</span>`;
}
function portrait(id){
  const person=people.get(id),ph=photos[id];
  const linked=photoLinks[id]?.type==='external';
  const focus=ph?.focus;
  const framing=focus?` style="width:${10000/focus[2]}%;transform:translate(-${focus[0]}%,-${focus[1]}%)"`:'';
  const initials=esc(person.en.split(' ').map(w=>w[0]).slice(0,2).join(''));
  return `<span class="pic${focus?' framed':''}${linked?' hasSource':''}" data-p="${id}" aria-hidden="true">${ph?`<img alt="" loading="lazy" src="${ph.src}"${framing}>`:initials}</span>`;
}
function credit(id){
  const ph=photos[id];
  if(!ph)return '';
  return `<small class="credit">${esc(ph.author)} · ${external(ph.rights,ph.license)} · ${external(ph.source,ph.publisher||'Wikimedia Commons')}${ph.fileURL?' · '+external(ph.fileURL,'사진 파일'):''}</small>`;
}
function photoType(id){
  return photos[id]?'local':photoLinks[id]?.type||'bio'
}
function peopleDeck(ids,chosen){
  const tabs=[['','전체'],['local','사진 수록'],['external','원문에 사진'],['bio','사진 미확인']];
  const buttons=tabs.map(([key,txt])=>{
    const count=key?ids.filter(id=>photoType(id)===key).length:ids.length;
    return count||key===chosen?`<button data-portraits="${key}" aria-pressed="${key===chosen}">${txt} <b>${count}</b></button>`:'';
  }).join('');
  const items=ids.filter(id=>!chosen||photoType(id)===chosen).map(id=>{
    const p=photoLinks[id];
    if(!p||p.type==='bio')return profileButton(id);
    return `<div class="linkedPerson">${profileButton(id)}<a href="${esc(p.source)}" aria-label="${esc(people.get(id).ko)} 사진 원문 열기" target="_blank" rel="noopener noreferrer">사진 원문 ↗</a></div>`;
  }).join('');
  return `<div class="photoBar" role="group" aria-label="인물 사진 구분">${buttons}</div>${items?`<div class="deck peopleDeck">${items}</div>`:'<div class="empty">이 구분에 해당하는 인물이 없습니다. <button data-portraits="">사진 구분 전체 보기</button></div>'}`;
}
function match(e,terms){
  const {r,year,tag,index}=e,k=$('kind').value;
  return (!$('category').value||r.category===$('category').value)&&(!$('periodFilter').value||Math.floor(year/10)*10===+$('periodFilter').value)&&(!k||(k==='주제별 첫 기록'?index===0:k===tag))&&terms.every(t=>/^\d{4}년?$/.test(t)?year===parseInt(t):r.search.includes(t)||fold(e.text+' '+e.kind).includes(t));
}
const eventBtn=e=>`data-card="${e.r.id}" data-event="${e.index}"`;
const cardButton=(r,content,cls='item')=>`<button class="${cls}" data-card="${r.id}">${content}</button>`;
function card(e){
  const {r,year,kind,index}=e,p=r.people;
  const snippet=overview||index===0;
  const line=snippet?(r.id==='fortran'?r.code.trim().split('\n').at(-1).trim():r.code.trim().split('\n')[0]):e.text;
  const actor=lead(e),other=p.filter(x=>x!==actor);
  if(r.id==='sql'&&year===1974)other.sort((a,b)=>Number(a[0]==='edgar-codd')-Number(b[0]==='edgar-codd'));
  const sub=other.length?`<button class="more second" data-person="${other[0][0]}" data-rel="${r.id}">${portrait(other[0][0])}<span>${esc(other[0][1])} ↗</span></button>`:`<button class="more" data-card="${r.id}" data-part="use">${esc(r.use[0])} ↗</button>`;
  return `<div class="unit" data-id="${r.id}" data-year="${year}">
   <button class="card" ${eventBtn(e)} title="${esc(e.text)}" aria-label="${year}년 ${esc(r.name)} ${esc(kind)} 상세">
     <span class="row">${stamp(r)}<b>${esc(title(r))}</b></span>
     <span class="type">${esc(kind)}　·　${esc(r.category)}</span>
     ${snippet?`<code>${esc(line)}</code>`:`<span class="eventline">${esc(line)}</span>`}
   </button>
   <button class="time" ${eventBtn(e)} aria-label="${year}년 ${esc(r.name)} ${esc(kind)} 기록">${year}</button>
   <div class="under"><button class="who" data-person="${actor[0]}" data-rel="${r.id}">${portrait(actor[0])}<span><b>${esc(actor[1])}</b><span class="role">${esc(actor[3])}</span></span></button><div class="subrow">${sub}${other.length>1?`<button class="extra" data-card="${r.id}" data-part="people" aria-label="${esc(r.name)} 관련 인물 모두 보기">+${other.length-1}</button>`:''}</div></div>
  </div>`;
}
function rail(year){
  let last=0;
  $('track').innerHTML=filtered.map(e=>{
    const gap=e.year-last;
    const skip=last&&gap>1?`<div class="break ${gap>9?'great':''}"><span>+${gap}년</span></div>`:'';
    last=e.year;
    return skip+card(e).replace('class="unit"','class="unit'+(gap?' is-first':'')+'"');
  }).join('');
  $('eras').innerHTML=periods.filter(t=>filtered.some(e=>Math.floor(e.year/10)*10===t)).map(t=>`<button data-jump="${t}">${t}년대</button>`).join('');
  $('hist').innerHTML=filtered.map(e=>`<i style="height:${(e.index===0?26:14)}px"></i>`).join('');
  layout(year);
}
function layout(year){
  const tr=$('track');
  tr.style.setProperty('--w',Math.round(202*zoom)+'px');
  tr.style.setProperty('--gap',Math.round(18*zoom)+'px');
  tr.style.setProperty('--h',Math.round(139*Math.max(1,zoom*.95))+'px');
  $('scale').textContent=Math.round(zoom*100)+'%';
  $('bigger').disabled=zoom>=1.5;$('smaller').disabled=zoom<=.8;
  const start=tr.getBoundingClientRect().left;
  offsets=[...tr.querySelectorAll('.unit')].map(u=>({year:+u.dataset.year,x:u.getBoundingClientRect().left-start,u}));
  jump(year,false);
}
function measure(){
  pending=0;
  if(!offsets.length||$('flow').hidden)return;
  const box=$('rail'),max=box.scrollWidth-box.clientWidth,x=box.scrollLeft;
  const v=offsets.filter(p=>p.x+202*zoom*.5>=x&&p.x+202*zoom*.5<=x+box.clientWidth);
  if(!v.length)return;
  currentYear=v[0].year;
  $('range').textContent=v.at(-1).year===currentYear?currentYear+'년':currentYear+' – '+v.at(-1).year;
  $('slide').value=max?1000*x/max:0;$('slide').disabled=!max;
  $('prev').disabled=x<2;$('next').disabled=x>max-2;
  $('slide').setAttribute('aria-valuetext',$('range').textContent);
  const marks=$('hist').children;
  offsets.forEach((p,i)=>marks[i].classList.toggle('visible',v.includes(p)));
  let active;
  for(const b of $('eras').children){const on=Math.floor(currentYear/10)*10===+b.dataset.jump;b.setAttribute('aria-pressed',on);if(on)active=b}
  if(active){const par=$('eras'),left=active.getBoundingClientRect().left-par.getBoundingClientRect().left;
    if(left<0||left+active.offsetWidth>par.clientWidth)par.scrollLeft+=left-par.clientWidth*.4}
}
const schedule=()=>{if(!pending)pending=requestAnimationFrame(measure)};
const motion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth';
function jump(year,animated=true){
  const o=offsets.find(p=>p.year>=year)||offsets.at(-1);
  if(!o)return;
  $('rail').scrollTo({left:Math.max(0,o.x-14),behavior:animated?motion():'instant'});schedule();
}
function years(){
  const groups=new Map();
  filtered.forEach(e=>{if(!groups.has(e.year))groups.set(e.year,[]);groups.get(e.year).push(e)});
  return [...groups].map(([year,items])=>`<div class="group" data-year="${year}"><h3>${year}</h3><div class="rows">${items.map(e=>`<button class="item" ${eventBtn(e)}>${stamp(e.r)}<div><strong>${esc(e.r.name)}<em>${esc(e.kind)}</em></strong><p>${esc(e.text)}</p></div>${portrait(lead(e)[0])}</button>`).join('')}</div></div>`).join('');
}
function profileButton(id,forLang){
  const a=people.get(id),rel=a.roles.find(t=>t.r===forLang)||a.roles[0];
  return `<button class="item" data-person="${id}" data-rel="${rel.r.id}">${portrait(id)}<div><strong>${esc(a.ko)}</strong><p>${esc(a.en)}</p><em>${esc(forLang?rel.p[3]:a.roles.map(b=>b.r.name).join(' · '))}</em></div></button>`;
}
function connections(recs){
  if(!recs.some(r=>r.id===focusID))focusID=recs[0].id;
  const r=byID[focusID];
  const related=new Map();
  for(const p of r.people)for(const rel of people.get(p[0]).roles)if(rel.r!==r)related.set(rel.r,'공통 인물 · '+p[1]);
  const relations=window.RELATED||[];
  for(const [left,right,role,url] of relations){
    const other=left===r.id?byID[right]:right===r.id?byID[left]:null;
    if(other)related.set(other,[role,url]);
  }
  return `<div class="mapTitle"><label for="rootLang">중심 기록</label><select id="rootLang">${recs.map(x=>`<option value="${x.id}" ${x===r?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
    <div class="connect"><div class="rows">${r.people.map(p=>profileButton(p[0],r)).join('')}</div>
    <div class="hub">${stamp(r)}<h2>${esc(r.name)}</h2><p>${esc(r.org)}</p><button data-card="${r.id}">탄생 배경과 코드 ↗</button></div>
    <div class="rows">${[...related].map(([x,info])=>`<div>${cardButton(x,`${stamp(x)}<div><b>${esc(x.name)}</b><p>${esc(Array.isArray(info)?info[0]:info)}</p></div>`)}${Array.isArray(info)?`<div class="basis">${external(info[1],'관계 근거')}</div>`:''}</div>`).join('')}
    <button class="item" data-card="${r.id}" data-part="use"><div><em>활용 사례</em><strong>${esc(r.use[0])}</strong></div></button></div></div>`;
}
function render(year=currentYear){
  const terms=$('query').value.trim().split(/\s+/).filter(Boolean).map(fold);
  const exact=findLang($('query').value.trim())||(terms.length>1?findLang(terms.find(v=>findLang(v))):null);
  filtered=all.filter(e=>(!exact||e.r===exact)&&match(e,terms));
  if(mode==='timeline'&&overview)filtered=filtered.filter(e=>{
    const y=highlights[e.r.id]||e.r.events[0][0];
    return e.year===y&&e.index===eventByLang(e.r,y);
  });
  const recs=[...new Set(filtered.map(e=>e.r))],ids=[...new Set(recs.flatMap(r=>r.people.map(p=>p[0])))];
  const direct=ids.filter(id=>terms.length&&terms.every(t=>fold(people.get(id).ko+people.get(id).en).includes(t)));
  const candidates=direct.length?direct:ids;
  const pf=mode==='people'?getParam().get('portraits'):'';
  const choice=['local','external','bio'].includes(pf)?pf:'';
  const shown=choice?candidates.filter(id=>photoType(id)===choice):candidates;
  for(const b of $('modes').children)b.setAttribute('aria-pressed',b.dataset.mode===mode);
  $('match').textContent=mode==='timeline'&&overview?`대표 기록 ${filtered.length}건`:`주제 ${recs.length} · 사건 ${filtered.length} · 인물 ${mode==='people'?shown.length:ids.length}`;
  $('scope').hidden=mode!=='timeline';
  for(const b of $('scope').children)b.setAttribute('aria-pressed',overview===(b.dataset.scope==='high'));
  $('flow').hidden=mode!=='timeline'||!filtered.length;
  $('other').hidden=!$('flow').hidden;
  $('kind').hidden=false;
  const target=$('other');
  if(!filtered.length)target.innerHTML='<div class="empty">일치하는 기록이 없습니다. <button data-action="reset">모든 기록 보기</button></div>';
  else if(mode==='timeline')rail(year);
  else if(mode==='years')target.innerHTML=years();
  else if(mode==='people')target.innerHTML=peopleDeck(candidates,choice);
  else if(mode==='uses')target.innerHTML=`<div class="deck">${recs.map(r=>`<button class="item usePreview" data-card="${r.id}" data-part="use"><div><div class="usePreviewHead">${stamp(r)}<b>${esc(title(r))}</b>${portrait(r.people[0][0])}</div><strong>${esc(r.use[0])} ↗</strong><p>${esc(r.use[1])}</p></div></button>`).join('')}</div>`;
  else target.innerHTML=connections(recs);
  target.scrollTop=0;
  $('footnote').textContent={timeline:'사건이 있는 해를 순서대로 배치했습니다. +숫자는 두 기록의 연도 차이입니다. 아래 인물은 해당 언어·기계의 기여자입니다.',years:'같은 해의 사건을 모았습니다. 기록을 누르면 당시의 배경, 코드, 인물과 근거를 확인할 수 있습니다.',people:'사진 촬영 시점은 사건 연도와 다를 수 있습니다. ‘사진 원문’으로 연결한 자료는 해당 기관이나 저자의 페이지에서 볼 수 있습니다.',map:'카드를 눌러 언어와 인물 사이를 이동합니다. 같은 인물이 참여한 기록과 설계에 영향을 준 관계를 구별했습니다.',uses:'제품별로 해당 언어가 쓰인 부분과 시기를 설명합니다. 서비스 전체의 구현 언어는 다를 수 있습니다.'}[mode];
  if(mode==='timeline'&&overview)$('footnote').textContent='주제마다 대표 사건 하나를 골랐습니다. ‘전체 사건’에서 개발과 공개, 실제 사용 시기를 나눠 볼 수 있습니다. +숫자는 연도 차이입니다.';
  $('featured').hidden=!!terms.length||!!$('category').value||!!$('periodFilter').value||!!$('kind').value||mode!=='timeline';
}

const related=[
 ['smalltalk','objective-c','설계 · 브래드 콕스는 Smalltalk에서 본 객체 간 메시지 전달을 C 환경에 도입했다.',byID['objective-c'].sources[3][1]],
 ['c','objective-c','구현 · 초기 전처리기는 객체에 메시지를 보내는 문법을 C 코드로 변환했다.',byID['objective-c'].sources[3][1]],
 ['boole','shannon','이론 적용 · 섀넌은 불 대수를 사용해 스위치의 열림과 닫힘을 표현했다.',byID.shannon.sources[0][1]],
 ['algol','simula','설계 · Simula I은 ALGOL 60을 바탕으로 모의실험에 필요한 기능을 더했다.',byID.simula.sources[0][1]],
 ['basic','smalltalk','구현 · 댄 잉걸스는 BASIC으로 초기 Smalltalk의 수식을 계산하는 프로그램을 작성했다.',byID.smalltalk.sources[0][1]],
 ['fortran','prolog','구현 · 마르세유 팀은 1973년 Prolog 1의 인터프리터를 포트란으로 작성했다.',byID.prolog.sources[0][1]],
 ['cpp','javascript','실행 엔진 · Chrome과 Node.js에서 JavaScript를 실행하는 V8은 C++로 작성했다.',byID.cpp.sources[1][1]],
 ['java','kotlin','상호 운용 · JVM에서 Kotlin과 Java 코드가 서로의 기능을 호출할 수 있다.',byID.kotlin.sources[2][1]],
 ['erlang','elixir','실행 환경 · Elixir는 Erlang 가상 머신에서 프로세스 간에 메시지를 주고받는다.',byID.elixir.sources[3][1]],
 ['erlang','gleam','실행 환경 · Gleam은 Erlang 가상 머신에서 실행할 수 있다.',byID.gleam.sources[1][1]],
 ['zig','rust','제품 전환 · Bun 팀이 Zig에서 Rust로 구현을 옮긴 경험을 공유했다.',byID.zig.sources[3][1]],
 ['b','c','B를 바탕으로 C의 자료형을 발전시켰다.','https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html'],
 ['c','cpp','C에 클래스와 자료 추상화 기능을 더했다.','https://www.stroustrup.com/bs_faq.html'],
 ['simula','cpp','Simula에서 클래스와 상속의 개념을 가져왔다.','https://www.stroustrup.com/bs_faq.html'],
 ['simula','smalltalk','Simula의 객체 개념이 Smalltalk 설계에 영향을 주었다.','https://www.stroustrup.com/bs_faq.html'],
 ['javascript','typescript','JavaScript에 정적 타입 검사를 도입했다.','https://devblogs.microsoft.com/typescript/ten-years-of-typescript/'],
 ['go','typescript','TypeScript 7의 도구를 Go로 다시 구현했다.','https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/'],
 ['flow-matic','cobol','COBOL 위원회가 참고한 선행 언어다.','https://archive.computerhistory.org/resources/access/text/2021/04/102785423-05-01-acc.pdf#page=162']
];
window.RELATED=related;
const seeSource=(r,i)=>`<a class="ref" href="${esc(r.sources[i][1])}" target="_blank" rel="noopener" title="${esc(r.sources[i][0])}">[${i+1}]</a>`;
function bibliography(r){
  return `<details class="refs"><summary>원자료와 확인 위치　${r.sources.length}건</summary>${r.sources.map(([name,url,loc],i)=>`<div><b>[${i+1}] ${external(url,name)}</b><p>${esc(loc)}</p></div>`).join('')}</details>`;
}
function syntax(code){
  return code.split('\n').map(v=>{
    const words=v.split(/("[^"]*"|'[^']*'|\/\/.*$|;;.*$|\b(?:class|def|from|import|struct|func|function|SELECT|FROM|WHERE|print|PRINT|return|const|if|let|var|val|int|void|new|fn|end|begin|char|static|fun|String|go|MOVE|TO|SUBTRACT|COMPUTE|GIVING|public|while|use|do|for|true|false|null|nil|local)\b|\b\d+(?:\.\d+)?\b)/g);
    return `<span>${words.map((w,n)=>n%2?`<b class="${/^['"]/.test(w)?'str':/^\d/.test(w)?'num':/^(\/\/|;;)/.test(w)?'comment':'kw'}">${esc(w)}</b>`:esc(w)).join('')}</span>`;
  }).join('');
}
function timelineOf(r,idx=-1){
  return `<div class="historylist">${r.events.map(([y,k,t,s],i)=>`<div class="${i===idx?'focus':''}"><b>${y}</b><span>${esc(k)}</span><p>${esc(t)} ${seeSource(r,s)}</p></div>`).join('')}</div>`;
}
function demoHTML(d,alt=false){
  const [label,expression,steps,desc,action]=d.demo(alt);
  return `<h4>${esc(d.lab)}</h4><div class="form"><span>${esc(label)}</span><b>${esc(expression)}</b></div><div class="steps">${steps.map(([name,value],i)=>`${i?`<i>${d.name==='COBOL'?(i===1?'−':'='):d.name==='Lisp'&&i===1?'+':'→'}</i>`:''}<div>${esc(name)}<b>${esc(value)}</b></div>`).join('')}</div><p>${esc(desc)}</p><button data-demo="${d.name}" aria-pressed="${alt}">${esc(action)}</button>`;
}
function recordHTML(r,idx){
  const art=photos['art-'+r.id],d=window.DEMOS.find(x=>x.name===r.name),also=links[r.id];
  const year=r.events[idx]?.[0]||r.events[0][0];
  return `<div class="eyebrow">${year}　 /　${esc(r.category)}　 /　${esc(r.org)}</div>
  <div class="heading">${stamp(r)}<h2 id="detailTitle">${esc(r.name)} <small>${esc(r.ko)}</small></h2></div>
  <h3>${esc(r.problem)}</h3><p class="lead">${esc(r.story)}</p>
  ${idx>=0?`<div class="notice"><b>${year}　${esc(r.events[idx][1])}</b><p>${esc(r.events[idx][2])} ${seeSource(r,r.events[idx][3])}</p></div>`:''}
  <section class="spread"><div class="codebox"><div class="row"><small>${esc(r.name)}</small><span>${r.category==='기초·기계'?'처리 절차 재구성':'코드 예시'}</span></div><pre><code>${syntax(r.code)}</code></pre><p>${esc(r.explain)}</p></div>
  <div class="usecase" id="usePart"><small>활용 사례</small><h4>${esc(r.use[0])}</h4><p>${esc(r.use[1])} ${seeSource(r,r.use[2])}</p>${art?`<figure><img alt="${esc(art.label)}" src="${art.src}"><figcaption>${esc(art.label)}${credit('art-'+r.id)}</figcaption></figure>`:''}</div></section>
  ${d?`<section class="experiment" aria-live="polite">${demoHTML(d)}</section>`:''}
  <section class="section" id="peoplePart"><h3>누가 어떤 일을 했을까?</h3>
  ${r.people.map(p=>`<div class="contributor"><button data-person="${p[0]}" data-rel="${r.id}">${portrait(p[0])}<span><b>${esc(p[1])} ↗</b><small>${esc(p[2])}</small></span></button><div><b>${esc(p[3])}</b><p>${esc(p[4])} ${seeSource(r,p[5])}</p></div></div>`).join('')}</section>
  <section class="section"><h3>${esc(r.name)} 연도별 기록</h3>${timelineOf(r,idx)}</section>
  <div class="morelinks"><button data-map="${r.id}">인물과 언어 관계도 →</button>${also?external(also[1],also[0]):''}</div>
  ${bibliography(r)}<p class="fine">코드와 절차는 이해를 돕기 위해 구성했습니다. 당시 문법과 오늘날의 문법, 실행 환경에 차이가 있을 수 있습니다. 인물 사진의 출처는 인물 이름을 누르면 확인할 수 있습니다.</p>`;
}
function photoContext(person){
  const ph=photos[person.id],out=photoLinks[person.id];
  if(ph?.type==='group'){
    const [x,y,size]=ph.focus;
    return `<figure class="historicPhoto"><div><img alt="${esc(ph.label)}" src="${ph.src}"><i aria-hidden="true" style="left:${x}%;top:${y}%;width:${size}%"></i></div>
      <figcaption><b>${esc(ph.label)}</b><p>${esc(ph.note)}</p>${credit(person.id)}</figcaption></figure>`;
  }
  if(!out)return credit(person.id);
  const show=out.type==='external';
  return `<div class="sourcePortrait"><div><b>${esc(out.publisher)}</b><p>${esc(out.note)}</p></div>${external(out.source,show?'원문에서 사진 보기':'저자 소개 보기')}</div>`;
}
function personHTML(person,rel){
  const roles=person.roles.slice().sort((a,b)=>(b.r.id===rel)-(a.r.id===rel));
  return `<div class="profiletitle">${portrait(person.id)}<div><div class="eyebrow">관련 기록 ${roles.length}건</div><h2 id="detailTitle">${esc(person.ko)}</h2><p>${esc(person.en)}</p></div></div>${photoContext(person)}
  ${roles.map(({r,p})=>`<section class="section"><div class="eyebrow">${esc(r.org)}　/　${esc(p[3])}</div>
  <h3>${esc(r.name)}</h3><p class="lead">${esc(p[4])} ${seeSource(r,p[5])}</p>
  ${cardButton(r,`${stamp(r)}<div><b>${esc(r.problem)}</b><p>${esc(r.name)} 탄생 배경 · 코드와 활용 사례 ↗</p></div>`)}
  ${r.people.length>1?`<h4>함께 살펴볼 인물</h4><div class="deck">${r.people.filter(n=>n[0]!==person.id).map(n=>profileButton(n[0],r)).join('')}</div>`:''}
  <h4>관련 사건 · ${esc(r.name)}</h4>${timelineOf(r)}${bibliography(r)}</section>`).join('')}`;
}
function sourcesHTML(){
  return `<h2 id="detailTitle">자료와 사진 출처</h2><p class="lead">연표는 개발, 구현, 문헌, 표준, 제품 공개, 실제 활용을 사건 단위로 구분합니다. 카드 첫 연도는 이번에 수집한 기록 중 가장 이른 시점입니다. 이름을 고르면 해당 인물의 구체적인 역할을 볼 수 있습니다.</p>
  <h3>사료와 기술 문서</h3><p>기술별로 개발자 회고와 매뉴얼, 논문, 박물관과 제품 개발팀의 기록을 연결했습니다. 일부는 공개 발췌나 서지에서 해당 대목만 확인했습니다. 원문 링크의 [번호]는 카드별 자료 순서입니다.</p>
  <h3>언어 아이콘</h3><p>${external('https://github.com/devicons/devicon','Devicon')} · ${external('https://github.com/devicons/devicon/blob/master/LICENSE','MIT License')} · © 2015 konpa. 식별을 위해 표시한 상표의 권리는 각 소유자에게 있습니다.</p><details class="refs"><summary>MIT License 전문</summary><pre>${esc(window.ICON_LICENSE)}</pre></details>
  <h3>인물과 기계 사진</h3><p>위키미디어 공용과 박물관, 학회, 재단에서 제공한 사진을 실었습니다. 사진은 원본 파일을 유지하고 화면에서 인물에 맞춰 일부만 표시합니다. 사진 촬영 시점은 사건 연도와 다를 수 있습니다.</p>
  <details class="refs"><summary>마이크 윌리엄스 사진 · Apache License 2.0 전문</summary><pre>${esc(window.PHOTO_LICENSE)}</pre></details>
  <details class="refs"><summary>외부 사진과 저자 소개</summary><p>사진을 다시 게시할 수 있는지 확인하지 못한 경우 원문으로 연결합니다.</p>${Object.entries(photoLinks).map(([id,p])=>`<div>${external(p.source,people.get(id).ko+' · '+p.publisher)}<p>${esc(p.note)}</p></div>`).join('')}</details>
  ${Object.entries(photos).map(([id,p])=>`<div class="creditrow"><img loading="lazy" src="${p.src}" alt=""><div><b>${esc(people.get(id)?.ko||p.label)}</b>${credit(id)}</div></div>`).join('')}`;
}
function activate(){
  const q=getParam(),r=findLang(q.get('lang')),legacy=r&&q.has('who')?r.people[+q.get('who')]?.[0]:null;
  const person=people.get(q.get('person')||legacy);
  const next=q.has('map')?'map':modes.includes(q.get('view'))?q.get('view'):'timeline';
  const change=mode!==next;
  if(change||q.has('map')&&r&&r.id!==focusID){
    mode=next;
    if(r)focusID=r.id;
    render();
  }
  if(q.has('sources')||person||(r&&!q.has('map'))){
    const index=q.has('event')?+q.get('event'):-1;
    $('content').innerHTML=q.has('sources')?sourcesHTML():person?personHTML(person,q.get('rel')||r?.id):recordHTML(r,Number.isInteger(index)&&r.events[index]?index:-1);
    $('label').textContent=q.has('sources')?'자료 안내':person?'인물별 기록':'언어와 사건';
    if(!$('detail').open)$('detail').showModal();
    document.body.classList.add('showdialog');
    $('detail').scrollTop=0;
    if(q.has('part'))requestAnimationFrame(()=>$((q.get('part')==='people'?'people':'use')+'Part')?.scrollIntoView({block:'center'}));
  }else if($('detail').open){
    $('detail').close();document.body.classList.remove('showdialog');
  }
}
function route(args,replace=false){
  const params=new URLSearchParams(args);
  if(mode==='people'&&!params.has('view')&&getParam().has('portraits'))params.set('portraits',getParam().get('portraits'));
  if(!params.has('view')&&mode!=='timeline')params.set('view',mode);
  const target=params.toString()?'#'+params.toString():location.pathname;
  if(!replace&&$('detail').open)depth++;else if(!replace)depth=0;
  history[replace?'replaceState':'pushState']({depth},'',target);activate();
}
let closing=false;
function closeDialog(){
  if(depth>0){closing=true;history.go(-depth);return}
  depth=0;
  route(mode==='map'?{map:1,lang:focusID}:mode==='people'&&getParam().has('portraits')?{view:mode,portraits:getParam().get('portraits')}:{view:mode},true);
}
function theme(on){
  document.documentElement.classList.toggle('dark',on);
  $('theme').innerHTML=on?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>':'<svg viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/></svg>';
  $('theme').setAttribute('aria-label',on?'밝게 보기':'어둡게 보기');
  try{localStorage.setItem('history-theme',on?'dark':'light')}catch{}
}
function reset(){
  overview=true;
  ['category','periodFilter','kind','query'].forEach(k=>$(k).value='');
  if(mode==='people'&&getParam().has('portraits'))route({view:'people'},true);
  render(1954);
}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');
  if(!b||ignoreClick)return;
  const d=b.dataset;
  if(d.portraits!==undefined){
    route(d.portraits?{view:'people',portraits:d.portraits}:{view:'people'},true);
    render();return;
  }
  if(d.scope){
    overview=d.scope==='high';
    if(overview){$('query').value='';$('kind').value='';$('periodFilter').value=''}
    render(currentYear);return;
  }
  if(d.mode){route(d.mode==='map'?{map:1,lang:focusID}:{view:d.mode});return}
  if(d.jump){jump(+d.jump);return}
  if(d.card){
    const args={lang:d.card};
    if(d.event!=null)args.event=d.event;
    if(d.part)args.part=d.part;
    route(args);return;
  }
  if(d.person){route({person:d.person,rel:d.rel});return}
  if(d.map){
    if(!filtered.some(e=>e.r.id===d.map))['category','periodFilter','kind','query'].forEach(k=>$(k).value='');
    depth=0;focusID=d.map;mode='map';render();route({map:1,lang:d.map},true);return
  }
  if(d.action==='sources'){route({sources:1});return}
  if(d.demo){
    const holder=b.closest('.experiment');
    holder.innerHTML=demoHTML(window.DEMOS.find(t=>t.name===d.demo),b.getAttribute('aria-pressed')!=='true');
    holder.querySelector('button').focus({preventScroll:true});return;
  }
  switch(b.id||d.action){
    case 'theme':theme(!document.documentElement.classList.contains('dark'));break;
    case 'return':if(depth>0)history.back();else closeDialog();break;
    case 'close':closeDialog();break;
    case 'bigger':case 'smaller':zoom=Math.round((zoom+(b.id==='bigger'?.1:-.1))*10)/10;layout(currentYear);break;
    case 'prev':case 'next':$('rail').scrollBy({left:(b.id==='prev'?-1:1)*Math.max(170,$('rail').clientWidth*.82),behavior:motion()});break;
    case 'reset':reset();break;
  }
});
$('detail').addEventListener('cancel',ev=>{ev.preventDefault();closeDialog()});
$('detail').addEventListener('click',ev=>{if(ev.target===$('detail')){const rect=ev.target.getBoundingClientRect();if(ev.clientX<rect.left||ev.clientX>rect.right||ev.clientY<rect.top||ev.clientY>rect.bottom)closeDialog()}});
document.addEventListener('change',ev=>{
  if(['category','periodFilter','kind'].includes(ev.target.id)){overview=false;render(0)}
  if(ev.target.id==='rootLang'){focusID=ev.target.value;render();route({lang:focusID,map:1},true)}
});
$('query').addEventListener('input',()=>{overview=false;render(0)});
document.addEventListener('keydown',ev=>{
  if(ev.key==='/'&&!$('detail').open&&ev.target!==$('query')){ev.preventDefault();$('query').focus()}
  if(ev.key==='Escape'&&ev.target===$('query')){$('query').value='';render(1954)}
});
const railEl=$('rail');
railEl.addEventListener('scroll',schedule,{passive:true});
$('slide').addEventListener('input',()=>{railEl.scrollLeft=+$('slide').value/1000*(railEl.scrollWidth-railEl.clientWidth)});
railEl.addEventListener('keydown',ev=>{
  const incr={'ArrowLeft':-1,'ArrowRight':1,Home:-1000,End:1000}[ev.key];
  if(incr){ev.preventDefault();railEl.scrollBy({left:incr*220*zoom,behavior:motion()})}
});
railEl.addEventListener('wheel',ev=>{
  if(!ev.shiftKey&&!ev.ctrlKey||ev.ctrlKey)return;
  if(ev.deltaY){ev.preventDefault();railEl.scrollLeft+=ev.deltaY}
},{passive:false});
railEl.addEventListener('pointerdown',ev=>{
  if(ev.pointerType==='mouse'&&ev.button===0)drag={from:ev.clientX,left:railEl.scrollLeft,moved:false};
});
window.addEventListener('pointermove',ev=>{
  if(!drag)return;
  const dx=ev.clientX-drag.from;
  if(!drag.moved&&Math.abs(dx)<5)return;
  if(!drag.moved){drag.moved=true;railEl.setPointerCapture(ev.pointerId);railEl.classList.add('grab')}
  railEl.scrollLeft=drag.left-dx;
});
function stopDrag(){
  if(drag?.moved){railEl.classList.remove('grab');ignoreClick=true;setTimeout(()=>ignoreClick=false,30)}
  drag=null;
}
window.addEventListener('pointerup',stopDrag);window.addEventListener('pointercancel',stopDrag);window.addEventListener('blur',stopDrag);
window.addEventListener('resize',()=>{if(!$('flow').hidden)schedule()});
window.addEventListener('popstate',()=>{
  depth=history.state?.depth||0;
  if(closing){closing=false;depth=0;closeDialog()}else activate()
});
window.addEventListener('hashchange',activate);
$('count').textContent=`주제 ${records.length}　·　사건 ${all.length}　·　인물 ${people.size}`;
$('period').textContent=low+' — '+high;
$('featured').innerHTML=`<div class="titlebar"><h2>직접 해보는 언어의 탄생</h2></div><div class="highlights">${['fortran','lisp','cobol'].map(id=>{const r=byID[id];return cardButton(r,`<span class="row"><small>${r.name} · ${r.category}</small>${portrait(r.people[0][0])}</span><strong>${esc(r.problem)}</strong>`,'story')}).join('')}</div>`;
try{theme(localStorage.getItem('history-theme')==='dark')}catch{theme(false)}
render(1954);activate();

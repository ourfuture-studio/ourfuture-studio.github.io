'use strict';
const $=id=>document.getElementById(id);
const {records,paths,photos,portraitLinks}=window.DB_DATA;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=v=>String(v).toLocaleLowerCase().replace(/[\s.·\-]/g,'');
const byID=Object.fromEntries(records.map(r=>[r.id,r]));
const people=new Map(),all=[];
const yr=y=>y<0?'기원전 약 '+Math.abs(y):String(y);
const era=y=>y<0?-3100:y<1900?1800:y<1950?1900:Math.floor(y/10)*10;
const eraLabel=y=>y<0?'고대 기록':y===1800?'19세기':y===1900?'1900–49':y+'년대';
const kinds=[['연구·발표',/논문|학회|시연|연구|심포지엄|증명|보고|구상|강연|제안|설계|기술 문서/],['표준·권고',/표준|권고/],['개발·출시',/공개|발표|출시|개발|버전|도입|지원|공급|구현|서비스|프로젝트|미리보기|상용|릴리스|시작/]];
const kindGroup=k=>kinds.find(v=>v[1].test(k))?.[0]||'기록·적용';
for(const r of records){
  for(const [ko,en,role] of r.people){
    if(!people.has(en))people.set(en,{ko,en,roles:[]});
    people.get(en).roles.push({r,role});
  }
  const base=fold([r.id,r.name,r.category,r.org,...r.people.flat()].join(' '));
  [[r.year,r.kind,r.title,0],...r.events].forEach(([year,kind,text,source],index)=>{
    const search=base+fold([kind,text,...(index?[]:[r.idea,r.problem,r.code,r.example,r.use])].join(' '));
    all.push({r,index,year,kind,text,source,search});
  });
}
all.sort((a,b)=>a.year-b.year);
const categories=[...new Set(records.map(r=>r.category))];
const periods=[...new Set(all.map(e=>era(e.year)))];
const opt=(v,l)=>`<option value="${esc(v)}">${esc(l)}</option>`;
$('category').innerHTML=opt('','전체 분야')+categories.map(c=>opt(c,c)).join('');
$('periodFilter').innerHTML=opt('','전체 시대')+periods.map(y=>opt(y,eraLabel(y))).join('');
$('kind').innerHTML=opt('','모든 사건')+[...new Set(all.map(e=>kindGroup(e.kind)))].map(k=>opt(k,k)).join('');
const icons={
  '기록·파일':'M5 2H15L20 7V22H5ZM15 2V8H20 M8 12H17M8 16H14',
  '계층·네트워크':'M9 2H15V8H9ZM12 8V12H5V16M12 12H19V16M2 16H8V22H2ZM16 16H22V22H16Z',
  '관계형':'M2 4H22V20H2ZM2 9H22M2 14H22M10 9V20',
  '저장·색인':'M4 6C4 1 20 1 20 6S4 11 4 6V18C4 23 20 23 20 18V6M4 12C4 17 20 17 20 12',
  '트랜잭션':'M4 7H20L16 3M20 17H4L8 21M9 11L12 14L17 9',
  '분산·클라우드':'M7 18C0 18 1 9 6 9C7 0 19 1 19 10C24 10 24 18 19 18ZM9 14V20M15 14V20',
  '분석·시계열':'M3 21V13H7V21ZM10 21V7H14V21ZM17 21V3H21V21Z',
  '객체·문서':'M9 3Q6 3 6 7V9L3 12L6 15V17Q6 21 9 21M15 3Q18 3 18 7V9L21 12L18 15V17Q18 21 15 21M11 9H13M11 15H13',
  'NoSQL':'M3 5H8V10H3ZM3 14H8V19H3ZM12 7H21M12 16H18',
  '그래프':'M5 9a3 3 0 1 0 .1 0M18 2a3 3 0 1 0 .1 0M17 16a3 3 0 1 0 .1 0M8 11L15 6M8 13L14 18M18 8V16',
  '벡터·검색':'M3 3V21H22M3 21L14 4M10 5L14 4L15 8M3 21L21 13L17 12M21 13L19 17'
};
function stamp(r){return `<span class="stamp" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${icons[r.category]||icons['분석·시계열']}"/></svg></span>`}
const photoType=en=>photos[en]?'local':portraitLinks[en]?.type==='photo'?'external':'reference';
function portrait(en){
  const a=photos[en],ini=en.split(' ').map(w=>w[0]);
  const focus=a?.focus,css=focus?` style="width:${10000/focus[2]}%;transform:translate(-${focus[0]}%,-${focus[1]}%)"`:'';
  const style=focus?' framed':photoType(en)==='external'?' hasSource':'';
  return `<span class="pic${style}" data-p="${esc(en)}" aria-hidden="true">${a?`<img src="${a.src}" alt="" loading="lazy"${css}>`:esc(ini[0]+ini.at(-1))}</span>`;
}
function personImageInfo(en){
  const a=photos[en],link=portraitLinks[en];
  if(a)return credit(a)+(a.note?`<p class="fine">${esc(a.note)}</p>`:'');
  if(!link)return '';
  return `<div class="sourcePortrait"><div><b>${esc(link.label)}</b>${link.note?`<p>${esc(link.note)}</p>`:''}</div>${source([link.type==='photo'?'원문에서 사진 보기':'관련 기록 보기',link.url])}</div>`;
}
const photoFilters={all:'전체',local:'사진 수록',external:'원문에 사진',reference:'사진 미확인'};
function peopleGallery(list,filter){
  const shown=list.filter(en=>filter==='all'||photoType(en)===filter);
  const bar=Object.entries(photoFilters).map(([key,title])=>`<button data-portraits="${key}" aria-pressed="${key===filter}">${title} <b>${key==='all'?list.length:list.filter(n=>photoType(n)===key).length}</b></button>`).join('');
  const tiles=shown.map(en=>{
    const link=portraitLinks[en];
    return `<div class="portraitItem">${personTile(en)}${link?.type==='photo'?`<a href="${esc(link.url)}" rel="noopener noreferrer" target="_blank" aria-label="${esc(people.get(en).ko)} 원문에서 사진 보기">원문에서 사진 보기 ↗</a>`:''}</div>`;
  }).join('');
  return head('데이터베이스를 만든 사람들','인물을 선택하면 참여한 연구와 관련 인물을 볼 수 있습니다. ↗ 표시는 사진이 실린 원문으로 연결됩니다.')+`<div class="photoBar" aria-label="인물 사진 표시 방식">${bar}</div>`+(tiles?`<div class="deck portraitDeck">${tiles}</div>`:'<p>이 분류에 해당하는 인물이 없습니다. 위에서 전체를 선택해 보세요.</p>');
}
function source(s){return `<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])} ↗</a>`}
function credit(a){return `<div class="fine">${source(['사진 원본',a.source])} · ${esc(a.author)} · ${source([a.license,a.rights])}</div>`}
const eventBtn=e=>`data-card="${e.r.id}" data-event="${e.index}"`;
const chip=(id,label)=>`<button class="tag" data-card="${id}">${esc(label||byID[id].name)} ↗</button>`;
const labLink=()=>'<button class="tag" data-mode="lab">강의 자료로 검색 방식 비교하기 →</button>';
function who(r){
  const p=r.people[0];
  const attr=p?`data-person="${esc(p[1])}"`:`data-card="${r.id}"`;
  return `<div class="under"><button class="who" ${attr}>${p?portrait(p[1]):photos['art-'+r.id]?`<img class="device" alt="" src="${photos['art-'+r.id].src}">`:stamp(r)}<span><b>${esc(p?.[0]||r.org)}</b><span class="role">${esc(p?.[2]||r.use)}</span></span></button>
    <div class="subrow"><button class="more" data-card="${r.id}" data-part="people">${r.people.slice(1).filter(p=>photos[p[1]]).slice(0,2).map(p=>portrait(p[1])).join('')}${r.people.length>1?'관련 인물 '+r.people.length+'명':esc(r.org)+' · 사례'} ↗</button></div></div>`;
}
function card(e){
  const {r,year,kind}=e;
  return `<div class="unit" data-id="${r.id}" data-year="${year}"><button class="card" ${eventBtn(e)} title="${esc(e.text)}" aria-label="${yr(year)}년 ${esc(r.name)} ${esc(kind)} 상세">
  <span class="row">${stamp(r)}<b>${esc(r.name)}</b></span>
  <span class="type">${esc(r.category)}　·　${esc(kind.split(' · ')[0])}</span>
  <span class="eventline">${esc(e.text)}</span></button>
  <button class="time" ${eventBtn(e)} aria-label="${yr(year)}년 ${esc(r.name)} ${esc(kind)} 기록">${yr(year)}</button>${who(r)}</div>`;
}
let mode='timeline',overview=true,zoom=1,currentYear=1951,filtered=[],offsets=[],pending=0,drag=null,ignoreClick=false;
function rail(year){
  let last=null;
  $('track').innerHTML=filtered.map(e=>{
    const gap=last===null?null:e.year-last,first=last!==e.year;
    const skip=gap>1?`<div class="break ${gap>9?'great':''}"><span>${last<0?'⋯':('+'+gap+'년')}</span></div>`:'';
    last=e.year;
    return skip+card(e).replace('class="unit"','class="unit'+(first?' is-first':'')+'"');
  }).join('');
  $('eras').innerHTML=periods.filter(t=>filtered.some(e=>era(e.year)===t)).map(t=>`<button data-jump="${t}">${eraLabel(t)}</button>`).join('');
  $('hist').innerHTML=filtered.map(e=>`<i style="height:${e.index===0?26:14}px"></i>`).join('');
  layout(year);
}

function layout(year){
  const tr=$('track');
  tr.style.setProperty('--w',Math.round(202*zoom)+'px');
  tr.style.setProperty('--gap',Math.round(18*zoom)+'px');
  tr.style.setProperty('--h',Math.round(155*Math.max(1,zoom*.95))+'px');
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
  $('range').textContent=v.at(-1).year===currentYear?yr(currentYear)+'년':yr(currentYear)+' – '+yr(v.at(-1).year);
  $('slide').value=max?1000*x/max:0;$('slide').disabled=!max;
  $('prev').disabled=x<2;$('next').disabled=x>max-2;
  $('slide').setAttribute('aria-valuetext',$('range').textContent);
  const marks=$('hist').children;
  offsets.forEach((p,i)=>marks[i].classList.toggle('visible',v.includes(p)));
  let active;
  for(const b of $('eras').children){const on=era(currentYear)===+b.dataset.jump;b.setAttribute('aria-pressed',on);if(on)active=b}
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
  return [...groups].map(([year,items])=>`<div class="group" data-year="${year}"><h3>${yr(year)}</h3><div class="rows">${items.map(e=>`<button class="item" ${eventBtn(e)}>${stamp(e.r)}<div><strong>${esc(e.r.name)}<em>${esc(e.kind)}</em></strong><p>${esc(e.text)}</p></div>${e.r.people.length?portrait(e.r.people[0][1]):""}</button>`).join('')}</div></div>`).join('');
}


const params=()=>new URLSearchParams(location.hash.slice(1));
const head=(t,d='')=>`<div class="dbhead"><h2>${esc(t)}</h2>${d?`<p>${esc(d)}</p>`:''}</div>`;
function personTile(en,r){
  const p=people.get(en),rel=p.roles.find(v=>v.r===r)||p.roles[0];
  return `<button class="item" data-person="${esc(en)}">${portrait(en)}<div><strong>${esc(p.ko)}</strong><p>${esc(p.en)}</p><em>${esc(rel.r.name)}${!r&&p.roles.length>1?' 외 '+(p.roles.length-1)+'건':''}</em>${r?`<p>${esc(rel.role)}</p>`:''}</div></button>`;
}
function trail(p,focus,scope){
  return `<section class="trail"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="steps">${p.ids.map(k=>byID[k]).sort((a,b)=>a.year-b.year).map(r=>`<button data-card="${r.id}" class="${focus===r.id||scope?.includes(r)?'now':''}">${stamp(r)}<span><small>${yr(r.year)} · ${esc(r.category)}</small>${esc(r.name)}</span></button>`).join('')}</div></section>`;
}
function render(year=currentYear){
  const q=$('query').value.trim().split(/\s+/).filter(Boolean).map(fold);
  const cat=$('category').value,ep=$('periodFilter').value,k=$('kind').value;
  const active=q.length||cat||ep||k;
  filtered=all.filter(e=>(!cat||e.r.category===cat)&&(!ep||era(e.year)===+ep)&&(!k||kindGroup(e.kind)===k)&&q.every(t=>/^\d{4}년?$/.test(t)?Math.abs(e.year)===parseInt(t):e.search.includes(t)||fold(yr(e.year)).includes(t)));
  if(mode==='timeline'&&overview)filtered=filtered.filter(e=>!e.index);
  const recs=[...new Set(filtered.map(e=>e.r))];
  let whoList=[...new Set(recs.flatMap(r=>r.people.map(p=>p[1])))];
  const direct=whoList.filter(en=>q.length&&q.every(t=>fold(en+people.get(en).ko).includes(t)));
  if(direct.length)whoList=direct;
  const filter=mode==='people'&&Object.hasOwn(photoFilters,params().get('portraits'))?params().get('portraits'):'all';
  const order={local:0,external:1,reference:2};
  whoList.sort((a,b)=>order[photoType(a)]-order[photoType(b)]||people.get(a).ko.localeCompare(people.get(b).ko,'ko'));
  const personCount=filter==='all'?whoList.length:whoList.filter(n=>photoType(n)===filter).length;
  const lab=mode==='lab',tl=mode==='timeline'&&filtered.length>0;
  $('tools').hidden=lab;
  $('query').closest('label').hidden=lab;
  $('flow').hidden=!tl;$('other').hidden=tl;$('scope').hidden=mode!=='timeline';
  $('featured').hidden=mode!=='timeline'||!!active;
  for(const b of $('modes').children)b.setAttribute('aria-pressed',b.dataset.mode===mode);
  for(const b of $('scope').children)b.setAttribute('aria-pressed',(b.dataset.scope==='high')===overview);
  $('match').textContent=mode==='timeline'&&overview?`대표 기록 ${filtered.length}건`:`주제 ${recs.length} · 사건 ${filtered.length} · 인물 ${personCount}`;
  $('footnote').textContent=tl?'카드를 누르면 배경과 작동 예시, 원문을 볼 수 있습니다. 가로 간격은 사건 순서에 맞췄습니다. 같은 연도의 순서는 선후를 뜻하지 않습니다.':'';
  if(tl){rail(year??filtered[0].year);return}
  const el=$('other');
  el.dataset.portraits=filter;
  if(lab)el.innerHTML=labHTML();
  else if(!filtered.length||mode==='people'&&!whoList.length)el.innerHTML=head('조건에 맞는 기록이 없습니다.','검색어 또는 필터를 바꿔 보세요.')+'<button data-action="reset" class="tag">검색 조건 초기화</button>';
  else if(mode==='years')el.innerHTML=years();
  else if(mode==='people')el.innerHTML=peopleGallery(whoList,filter);
  else if(mode==='map')el.innerHTML=head('어떤 문제를 함께 풀었을까?',active?'선택한 주제는 진하게 표시했습니다. 선은 함께 비교할 주제를 잇습니다.':'선은 같은 문제를 다룬 주제를 연도순으로 잇습니다. 직접 영향을 주었는지는 카드별 근거를 참고하세요.')+paths.filter(p=>p.ids.some(id=>recs.includes(byID[id]))).map(p=>trail(p,'',active?recs:null)).join('');
  else el.innerHTML=head('어디에 쓰였을까?','활용 배경을 누르면 원자료와 함께 구체적인 예시를 볼 수 있습니다.')+`<div class="deck">${recs.map(r=>`<button class="item" data-card="${r.id}">${stamp(r)}<div><em>${yr(r.year)} · ${esc(r.name)}</em><p>${esc(r.use)}</p></div></button>`).join('')}</div>`;
  el.scrollTop=0;
}
const sources=r=>`<ol class="refs">${r.sources.map(s=>`<li>${source(s)}<p>${esc(s[2])}</p></li>`).join('')}</ol>`;
function topic(r,i){
  const active=all.find(e=>r===e.r&&e.index===i)||all.find(e=>r===e.r&&!e.index);
  const photo=photos['art-'+r.id];
  const dates=all.filter(e=>e.r===r);
  return `<div class="heading">${stamp(r)}<div><div class="eyebrow">${esc(r.category)} · ${esc(r.org)}</div><h2 id="detailTitle">${esc(r.name)}</h2></div></div>
  <div class="sectiondate">${dates.map(e=>`<button ${eventBtn(e)} aria-pressed="${e===active}">${yr(e.year)} · ${esc(e.kind)}</button>`).join('')}</div>
  <div class="dateinfo"><strong>${esc(active.text)}</strong><span>${source(r.sources[active.source])}</span></div>
  <h3 class="problem">${esc(r.problem)}</h3><p>${esc(r.idea)}</p>
  ${photo?`<figure class="periodphoto"><img alt="${esc(photo.label)}" src="${photo.src}"><figcaption>${esc(photo.label)}${credit(photo)}</figcaption></figure>`:''}
  <div class="example"><b>작동 예시</b><pre>${esc(r.code)}</pre><p>${esc(r.example)}</p></div>
  <section id="peopleBlock"><h3>활용과 배경</h3><p>${esc(r.use)}</p>
  ${r.people.length?`<div class="deck">${r.people.map(p=>personTile(p[1],r)).join('')}</div>`:''}</section>
  <h3>확인한 자료</h3>${sources(r)}<h3>연결해서 보기</h3>
  ${paths.filter(p=>p.ids.includes(r.id)).map(p=>trail(p,r.id)).join('')}${labLink()}`;
}
function bio(en){
  const p=people.get(en),other=[...new Set(p.roles.flatMap(v=>v.r.people.map(q=>q[1])))].filter(v=>v!==en);
  return `<div class="profiletitle">${portrait(en)}<div><div class="eyebrow">${esc(p.en)}</div><h2 id="detailTitle">${esc(p.ko)}</h2></div></div>
  ${personImageInfo(en)}
  <h3>어떤 일에 참여했을까?</h3>${p.roles.map(({r,role})=>`<section class="bio">${chip(r.id,yr(r.year)+' · '+r.name)}<p>${esc(role)}</p><small>기록의 기관 · ${esc(r.org)}</small>${sources(r)}</section>`).join('')}
  ${other.length?`<h3>같은 주제에 등장하는 인물</h3><p class="fine">같은 카드에 등장해도 참여 시점과 역할은 다를 수 있습니다.</p><div class="deck">${other.map(n=>personTile(n,p.roles.find(t=>t.r.people.some(a=>a[1]===n))?.r)).join('')}</div>`:''}`;
}
function credits(){
  return `<h2 id="detailTitle">자료와 사진 출처</h2><p>기원전 연대는 유물의 추정 범위입니다. 대표 연표에는 주제별로 한 사건을 골랐습니다. 전체 사건에서 연구와 제품의 다른 시점을 확인하세요. 작동 예시는 원리를 보여주기 위해 다시 구성했습니다.</p><h3>사진 · Wikimedia Commons</h3><p>목록에서는 인물의 얼굴이 보이도록 사진의 표시 범위를 조정했습니다. 출처와 이용 조건은 각 사진 옆에 있습니다.</p>
  ${Object.values(photos).map(a=>`<div class="photoindex"><img loading="lazy" alt="" src="${a.src}"><div><b>${esc(a.label)}</b>${credit(a)}</div></div>`).join('')}<h3>주제별 문헌</h3>${records.map(r=>`<details><summary>${yr(r.year)} · ${esc(r.name)}</summary>${sources(r)}</details>`).join('')}`;
}


const lessons=[
  {id:11,title:'기본 키와 외래 키',tag:'연결',line:'학생 번호로 수강 기록과 학생을 연결한다.',q:'누가 이 수업을 들어요?',angle:11,doc:19,term:'누가'},
  {id:15,title:'트랜잭션과 복구',tag:'안전',line:'계좌 이체 중 실패하면 출금과 입금을 함께 취소한다.',q:'돈이 한쪽에서만 빠졌어요.',angle:53,doc:48,term:'돈'},
  {id:16,title:'인덱스',tag:'탐색',line:'색인으로 조건에 맞는 행의 범위를 좁혀 읽는다.',q:'왜 매번 표를 전부 읽나요?',angle:76,doc:83,term:'표'}
];
let selected=1,method='join';
const methods={join:'관계형',key:'키·값',doc:'문서',graph:'그래프',vector:'벡터 검색'};
function labHTML(){
  const d=lessons[selected];
  const pick=lessons.map((v,i)=>`<button data-pick="${i}" aria-pressed="${v===d}"><small>사례 0${i+1}</small>${v.q}</button>`).join('');
  const choices=Object.entries(methods).map(([k,v])=>`<button data-method="${k}" aria-pressed="${method===k}">${v}</button>`).join('');
  const table=(caption,cols,f)=>`<table><caption>${caption}</caption><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${lessons.map((v,i)=>`<tr class="${v===d?'hit':''}">${f(v,i).map(s=>`<td>${s}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const line=`<div class="result"><small>찾은 강의 ${d.id}</small><b>${d.title}</b>${d.line}</div>`;
  let visual,ask,how,refs;
  if(method==='join'){
    ask=`분류가 ‘${d.tag}’인 강의의 제목은?`;
    visual=`<div class="join">${table('분류표',['분류','강의 번호'],v=>[v.tag,v.id])}<span>${d.id} = ${d.id}</span>${table('강의표',['번호','제목'],v=>[v.id,v.title])}</div>`;
    how=`분류표에서 ‘${d.tag}’에 해당하는 강의 번호는 ${d.id}입니다. 강의표에서 같은 번호의 행을 연결하면 제목은 ‘${d.title}’입니다. 두 표에서 강의 번호가 같은 행끼리 연결하는 것이 조인 조건입니다.`;refs=['codd','sequel','er'];
  }else if(method==='key'){
    ask=`키 lesson:${d.id}에 저장한 값은?`;visual=table('키로 한 번에 요청',['키','저장한 값'],v=>['lesson:'+v.id,v.title]);
    how=`키를 이미 알고 있어 바로 제목을 요청할 수 있습니다. 질문만 보고 알맞은 키를 찾으려면 별도의 분류표나 검색 기능이 필요합니다.`;refs=['dynamo','redis','dynamodb'];
  }else if(method==='doc'){
    ask=`${d.id}번 강의의 제목과 설명을 한꺼번에 보려면?`;visual=`<pre>${esc(JSON.stringify({번호:d.id,제목:d.title,설명:{분류:d.tag,본문:d.line}},null,2))}</pre>`;
    how='강의 하나에 필요한 필드를 문서로 묶었습니다. 다른 강의에는 동영상 주소 같은 필드를 추가할 수 있습니다. 같은 내용을 여러 문서에 복사하면 수정할 곳도 늘어납니다.';refs=['xquery','mongodb','jsonb'];
  }else if(method==='graph'){
    ask=`분류가 ‘${d.tag}’인 강의의 선수 주제는?`;
    visual=`<div class="nodes"><b>${d.tag}</b><span>다루는 강의 <i>→</i></span><b>${d.id}번<br>${d.title}</b><span>먼저 배울 내용 <i>→</i></span><b>${selected?'11번<br>기본 키와 외래 키':'10번<br>DB가 필요한 이유'}</b></div>`;
    how=`‘${d.tag}’에서 강의로, 강의에서 선수 주제로 두 번 연결을 따라갔습니다. 여기서 선은 편집자가 정한 학습 순서입니다. 벡터 사이의 거리와는 별개입니다.`;refs=['neo4j','cypher','gql'];
  }else{
    ask='강의 번호나 분류를 모르면 어떤 문단이 가까울까?';
    const rad=deg=>deg*Math.PI/180,pt=(theta,len)=>[36+len*Math.cos(rad(theta)),204-len*Math.sin(rad(theta))];
    const actual=lessons.map(v=>({...v,score:Math.cos(rad(v.doc-d.angle))})).sort((a,b)=>b.score-a.score);
    const arrow=(deg,n,hl,label)=>{
      const [x,y]=pt(deg,n),[a,b]=pt(deg,n+18);
      return `<g stroke="${hl}" fill="${hl}"><path d="M36 204L${x} ${y}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="4"/><text x="${a}" y="${b+4}" stroke="none" text-anchor="middle" font-size="13">${label}</text></g>`;
    };
    visual=`<div class="cos"><svg viewBox="0 0 258 226" role="img" aria-label="질문과 세 문단 벡터의 방향 비교"><path d="M36 10V204H244" stroke="#62728e" fill="none"/>${lessons.map(v=>arrow(v.doc,167,v===d?'#94e6cd':'#aebeda',v.id+'번')).join('')}${arrow(d.angle,110,'#ffd091','질문')}</svg>
    <div><small>코사인 유사도 순위</small>${actual.map((v,j)=>`<div class="score">${j+1}위　${v.id}번 <b>${v.score.toFixed(3)}</b><i style="width:${v.score*100}%"></i></div>`).join('')}</div></div>`;
    how=`세 본문에서 검색어 ‘${d.term}’의 일치 건수는 ${lessons.filter(l=>l.line.includes(d.term)).length}건입니다. 예시 벡터에서는 질문(${d.angle}°)과 ${actual[0].id}번(${actual[0].doc}°)의 각도 차가 가장 작습니다. cos(${Math.abs(actual[0].doc-d.angle)}°) ≈ ${actual[0].score.toFixed(3)}으로 1위입니다. 각도는 원리를 보이기 위해 직접 정했습니다. 점수는 정답일 확률을 뜻하지 않습니다.`;refs=['vsm','lucene','hnsw','pgvector','milvus','chroma'];
  }
  return `<div class="lab">${head('같은 강의 자료를 다섯 방식으로 찾기','사례를 고른 뒤 조회 방식을 바꿔 보세요. 주어진 단서가 번호인지, 관계인지, 문장인지에 따라 찾는 과정이 달라집니다.') }
    <div class="cases">${pick}</div><div class="sectiondate">${choices}</div>
    <div class="scene"><div><h3>${ask}</h3>${visual}</div><div>${method==='graph'?'<div class="result"><small>먼저 볼 주제</small><b>'+(selected?'11번 · 기본 키와 외래 키':'10번 · DB가 필요한 이유')+'</b></div>':line}<p aria-live="polite">${how}</p>${refs.map(id=>chip(id)).join('')}</div></div>
    <details><summary>공통 자료와 비교 조건 보기</summary>${table('기초 데이터베이스 11·15·16편을 바탕으로 만든 예시',['번호','분류','본문'],v=>[v.id,v.tag,v.line])}<p>분류와 선수 관계는 사례별로 미리 지정했습니다. 벡터 검색은 문장에 부여한 2차원 예시 벡터 세 개를 전부 비교합니다. 실제 DB 서버나 임베딩 모델은 호출하지 않습니다.</p></details></div>`;
}

function theme(on){
  document.documentElement.classList.toggle('dark',on);
  $('theme').innerHTML=on?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>':'<svg viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/></svg>';
  $('theme').setAttribute('aria-label',on?'밝게 보기':'어둡게 보기');
  try{localStorage.setItem('history-theme',on?'dark':'light')}catch{}
}

let depth=history.state?.depth||0,closing=false,seen='';
function activate(force=false){
  if(!force&&seen===location.href)return;
  seen=location.href;
  const p=params(),view=p.get('view')||'timeline',r=byID[p.get('topic')],en=p.get('person');
  if(p.has('q')&&$('query').value!==p.get('q')){
    $('query').value=p.get('q');overview=false;currentYear=null;
    for(const id of ['category','periodFilter','kind'])$(id).value='';
    force=true;
  }
  const prev=mode;mode=['timeline','years','people','map','uses','lab'].includes(view)?view:'timeline';
  const dialog=$('detail');
  if(mode==='lab'){
    if(Object.hasOwn(methods,p.get('method')))method=p.get('method');
    if(['0','1','2'].includes(p.get('case')))selected=+p.get('case');
  }
  if(mode!==prev||force&&(!offsets.length||p.has('q'))||mode==='lab'&&!p.has('topic')||mode==='people'&&$('other').dataset.portraits!==(p.get('portraits')||'all'))render();
  if(p.has('sources')||r&&records.includes(r)||people.has(en)){
    $('label').textContent=people.has(en)?'인물':p.has('sources')?'자료 안내':r.category;
    $('return').hidden=!depth;
    $('content').innerHTML=people.has(en)?bio(en):p.has('sources')?credits():topic(r,+p.get('event')||0);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;$('content').scrollTop=0;
    if(p.get('part')==='people')$('peopleBlock')?.scrollIntoView({block:'start'});
  }else if(dialog.open)dialog.close();
}
function route(obj,replace=false){
  const isDetail=obj.person||obj.topic||obj.sources;
  if(isDetail&&mode!=='timeline')obj.view=mode;
  if(obj.view==='people'&&!obj.portraits&&params().has('portraits'))obj.portraits=params().get('portraits');
  if(obj.portraits==='all')delete obj.portraits;
  if($('query').value.trim()&&obj.view!=='lab')obj.q=$('query').value.trim();
  if(obj.view==='lab'){obj.method=method;obj.case=selected}
  if(!replace)depth=isDetail&&$('detail').open?depth+1:0;
  const hash=new URLSearchParams(obj).toString();
  const url=location.pathname+location.search+(hash?'#'+hash:'');
  try{history[replace?'replaceState':'pushState']({depth},'',url)}catch{location.hash=hash}
  activate(true);
}
function closeDialog(){
  if(depth>0){closing=true;history.go(-depth);return}
  route({view:mode},true);
}
function reset(){
  if(mode==='people'&&params().has('portraits'))route({view:mode,portraits:'all'},true);
  overview=true;
  ['category','periodFilter','kind','query'].forEach(k=>$(k).value='');
  updateQuery();render(1951);
}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');
  if(!b||ignoreClick)return;
  const d=b.dataset;
  if(d.portraits){route({view:'people',portraits:d.portraits},true);return}
  if(d.mode){if($('detail').open&&mode===d.mode){closeDialog();return}route({view:d.mode});if(d.mode==='lab')$('modes').scrollIntoView({block:'start'});return}
  if(d.scope){overview=d.scope==='high';if(overview){$('kind').value='';$('periodFilter').value='';$('query').value=''}render(currentYear);return}
  if(d.jump){jump(+d.jump);return}
  if(d.card){
    const args={topic:d.card};
    if(d.event!==undefined)args.event=d.event;
    if(d.part)args.part=d.part;
    route(args,params().get('topic')===d.card);return;
  }
  if(d.person){route({person:d.person});return}
  if(d.method||d.pick!==undefined){
    if(d.method)method=d.method;else selected=+d.pick;
    const pos=$('other').scrollTop;
    const pl=new URLSearchParams({view:'lab',method,case:selected});
    try{history.replaceState({depth:0},'','#'+pl);seen=location.href}catch{}
    $('other').innerHTML=labHTML();$('other').scrollTop=pos;
    $('other').querySelector(d.method?'[data-method][aria-pressed="true"]':'[data-pick][aria-pressed="true"]').focus({preventScroll:true});return;
  }
  switch(b.id||d.action){
    case 'sources':route({sources:1});break;
    case 'theme':theme(!document.documentElement.classList.contains('dark'));break;
    case 'return':if(depth)history.back();else closeDialog();break;
    case 'close':closeDialog();break;
    case 'bigger':case 'smaller':zoom=Math.round((zoom+(b.id==='bigger'?.1:-.1))*10)/10;layout(currentYear);break;
    case 'prev':case 'next':$('rail').scrollBy({left:(b.id==='prev'?-1:1)*Math.max(170,$('rail').clientWidth*.82),behavior:motion()});break;
    case 'reset':reset();break;
  }
});
$('detail').addEventListener('cancel',ev=>{ev.preventDefault();closeDialog()});
$('detail').addEventListener('click',ev=>{if(ev.target===$('detail')){const r=ev.target.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeDialog()}});
function updateQuery(){
  if(!params().has('q')&&!params().has('portraits'))return;
  const args=new URLSearchParams({view:mode});
  if($('query').value.trim())args.set('q',$('query').value.trim());
  try{history.replaceState({depth:0},'','#'+args);seen=location.href}catch{}
}
function search(){overview=false;updateQuery();render(null)}
document.addEventListener('change',ev=>{if(['category','periodFilter','kind'].includes(ev.target.id))search()});
$('query').addEventListener('input',search);
document.addEventListener('keydown',ev=>{
  if(ev.key==='/'&&mode!=='lab'&&!$('detail').open&&ev.target!==$('query')){ev.preventDefault();$('query').focus()}
  if(ev.key==='Escape'&&ev.target===$('query')){$('query').value='';updateQuery();render(null)}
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
  if(closing){closing=false;depth=0;route({view:mode},true)}else activate();
});
window.addEventListener('hashchange',()=>activate());
$('count').textContent=`주제 ${records.length}　·　사건 ${all.length}　·　인물 ${people.size}`;
$('period').textContent=yr(all[0].year)+' — '+all.at(-1).year;
$('featured').innerHTML=`<div class="titlebar"><h2>어떤 문제부터 살펴볼까요?</h2></div><div class="highlights">
  ${[['codd','관계형','학생과 과목을 어떻게 연결할까?'],['nosql-name','NoSQL','서로 다른 DB가 왜 같은 이름으로 불렸을까?'],['','그래프와 벡터 · 비교 실습','관계를 따라갈 때와 비슷한 문장을 찾을 때 무엇이 다를까?']].map(([id,name,t])=>`<button class="story" ${id?'data-card="'+id+'"':'data-mode="lab"'}><span class="row"><small>${name}</small>↗</span><strong>${t}</strong></button>`).join('')}</div>`;
try{theme(localStorage.getItem('history-theme')==='dark')}catch{theme(false)}

activate(true);

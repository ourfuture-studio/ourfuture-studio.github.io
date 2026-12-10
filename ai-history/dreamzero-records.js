/* DreamZero paper-specific people and coauthorship, after catalogue setup. */
(function(){
  'use strict';
  const entry=window.AtlasEntries.get('dreamzero');
  if(!entry?.content?.article)throw new Error('Load the DreamZero article before its records.');
  const events=window.TIMELINE_DATA,profiles=window.ATLAS_PEOPLE_PROFILES,backgrounds=window.ATLAS_PERSON_BACKGROUNDS;
  if(events.some(e=>e.id==='dreamzero'))throw new Error('Duplicate DreamZero event.');
  const event={id:'dreamzero',year:2026,track:'neural',visual:'network',mapGlyph:'world-action',...entry.record,content:entry.content};
  events.push(event);
  const sourceRows=[
    {id:'dreamzero-paper-2026',title:'Ye 외 · World Action Models are Zero-shot Policies · v1',url:'https://arxiv.org/pdf/2602.15922v1#page=1',scope:'PDF p.1의 36명 공동저자·NVIDIA·†Project Leads 네 명 표기. 책임연구 참여를 기록하며 개인별 구현 역할이나 지도 관계로 바꾸지 않는다.'},
    {id:'dreamzero-project-2026',title:'NVIDIA 연구팀 · DreamZero 공식 프로젝트',url:'https://dreamzero0.github.io/',scope:'논문과 연결된 공식 프로젝트의 저자·Project Leads / Core Contributors, 모델과 실험 소개.'}
  ];
  const selected=[
    {id:'seonghyeon-ye',name:'Seonghyeon Ye',aliases:[],tagline:'다음 장면과 로봇 행동을 함께 예측하는 정책',intro:'Seonghyeon Ye는 2026년 NVIDIA DreamZero 논문의 첫 번째 저자이며 네 Project Leads 중 한 명이다. 영상 생성 모델에서 배운 시공간 패턴을 로봇 행동에 연결하는 공동연구에 참여했다. 이 카드에서는 관측·지시·상태를 받아 미래 영상과 행동을 함께 생성하고, 실제 관측에서 다시 이어 가는 설계를 읽는다.'},
    {id:'linxi-fan',name:'Linxi “Jim” Fan',aliases:['Linxi Fan','Jim Fan'],tagline:'영상 세계모델과 로봇 정책의 공동연구',intro:'Linxi “Jim” Fan은 2026년 NVIDIA DreamZero 원논문의 공동저자이자 네 Project Leads 중 한 명이다. DreamZero는 미리 학습한 영상 생성 모델을 출발점으로, 이후 장면과 로봇 행동을 같은 모델에서 생성하려 한 연구다. 언어 지시·움직임·실제 실행의 연결과 새로운 과제·환경에서의 평가를 함께 살펴본다.'},
    {id:'joel-jang',name:'Joel Jang',aliases:[],tagline:'생성한 장면과 행동의 대응을 학습하다',intro:'Joel Jang은 2026년 NVIDIA DreamZero 공동연구의 네 Project Leads 중 한 명이다. 원논문은 영상 예측과 행동 생성을 단일 DiT 안에서 공동 학습하고, 실행 뒤 실제 관측을 다음 문맥에 반영한다. 이 카드에서는 두 출력의 일치가 무엇을 뜻하는지, 어떤 실패와 적용 조건이 남는지도 함께 읽는다.'}
  ];
  const work={id:'dreamzero',eventId:'dreamzero',year:2026,dateLabel:event.dateLabel,title:event.title,summary:event.summary,type:'영상·행동 공동 생성·로봇 정책',track:event.track,people:event.people,authorNote:event.authorNote,sources:event.sources,caveat:event.caveat,content:entry.content};
  for(const p of selected){
    let profile=profiles.find(q=>q.id===p.id);
    if(!profile){profile={id:p.id,name:p.name,nameKo:'',aliases:p.aliases,tags:['neural'],roles:['NVIDIA DreamZero 공동연구','원문 Project Lead'],tagline:p.tagline,intro:p.intro,works:[]};profiles.push(profile);}
    if(!profile.works.some(w=>(w.eventId||w.id)==='dreamzero'))profile.works.push({...work});
    let row=backgrounds.find(q=>q.personId===p.id);
    if(!row){row={personId:p.id,origin:null,education:[],researchPlaces:[],background:'2026년 DreamZero 원논문에 NVIDIA 소속 Project Lead로 기록된다. 영상 생성의 시공간 패턴과 로봇 행동을 연결하는 연구에 참여했다.',backgroundSourceIds:sourceRows.map(s=>s.id),connections:[],sources:[]};backgrounds.push(row);}
    row.sources=row.sources||[];for(const s of sourceRows)if(!row.sources.some(v=>v.id===s.id))row.sources.push({...s});
    row.researchPlaces=row.researchPlaces||[];
    if(!row.researchPlaces.some(r=>r.sourceIds?.includes('dreamzero-paper-2026')))row.researchPlaces.push({institutionId:'nvidia',name:'NVIDIA · DreamZero 공동연구',period:'2026 · 원논문의 소속 표기',note:'원문에 표기된 Project Lead 역할과 당시 공동연구 소속.',sourceIds:sourceRows.map(s=>s.id)});
    row.connections=row.connections||[];
    if(p.id==='linxi-fan'){
      const bio={id:'jim-fan-personal-bio',title:'Linxi “Jim” Fan · 개인 연구 소개',url:'https://jimfan.me/',scope:'자기소개·박사학위 논문 항목. Stanford Vision Lab의 박사학위와 Fei-Fei Li 지도, Columbia 2016년 졸업을 명시한다. 2026-12-11 확인.'};
      if(!row.sources.some(s=>s.id===bio.id))row.sources.push(bio);
      row.background='Columbia University를 2016년에 졸업했고, Stanford Vision Lab에서 Fei-Fei Li의 지도로 박사학위를 받았다. 시각 에이전트·강화학습·대규모 시스템을 연구하며, 2026년 NVIDIA DreamZero의 Project Lead 공동저자로 참여했다.';
      row.backgroundSourceIds=[bio.id,'dreamzero-paper-2026'];
      row.education=[{name:'Columbia University',detail:'2016년 졸업',period:'2016',sourceIds:[bio.id]},{name:'Stanford University · Stanford Vision Lab',detail:'박사 · Fei-Fei Li 지도',period:'박사 연구',sourceIds:[bio.id]}];
      if(!row.researchPlaces.some(r=>r.institutionId==='stanford-university'))row.researchPlaces.push({institutionId:'stanford-university',name:'Stanford Vision Lab',period:'박사 연구',note:'Fei-Fei Li의 지도로 시각 에이전트를 연구했다.',sourceIds:[bio.id]});
      if(!row.connections.some(c=>c.personId==='fei-fei-li'&&c.kind==='advisor'))row.connections.push({personId:'fei-fei-li',name:'Fei-Fei Li',nameKo:'페이페이 리',kind:'advisor',relation:'student-of',label:'Stanford 박사 지도 관계',description:'Fan의 개인 소개와 박사학위 논문 항목은 Stanford Vision Lab에서 Fei-Fei Li의 지도로 박사학위를 받았다고 명시한다.',period:'박사 연구',sourceIds:[bio.id]});
    }
    if(p.id==='joel-jang'){
      const bio={id:'joel-jang-personal-bio',title:'Joel Jang · 개인 연구 소개와 Education',url:'https://joeljang.github.io/',scope:'Education의 Korea University 학사2017.03–2021.02, KAIST AI 석사2021.03–2023.08, University of Washington 박사과정2023.09–2025.05(on leave)를 확인했다. 박사학위 취득으로 표시하지 않는다. 2026-12-11 확인.'};
      if(!row.sources.some(s=>s.id===bio.id))row.sources.push(bio);
      row.background='고려대학교에서 컴퓨터과학 학사, KAIST에서 인공지능 석사 과정을 거쳤다. 개인 이력은 University of Washington의 박사과정 참여 기간과 on leave 상태를 구분해 기록한다. 2026년 NVIDIA DreamZero의 Project Lead로 영상 세계모델과 로봇 정책을 연결하는 공동연구에 참여했다.';
      row.backgroundSourceIds=[bio.id,'dreamzero-paper-2026'];
      row.education=[{name:'Korea University · 고려대학교',detail:'컴퓨터과학 학사',period:'2017.03–2021.02',sourceIds:[bio.id]},{name:'KAIST',detail:'인공지능 석사 · Minjoon Seo 지도',period:'2021.03–2023.08',sourceIds:[bio.id]},{name:'University of Washington',detail:'박사과정 참여 · Luke Zettlemoyer·Dieter Fox 지도; 개인 이력 on leave 표기',period:'2023.09–2025.05',sourceIds:[bio.id]}];
    }
    for(const peer of selected.filter(q=>q.id!==p.id))if(!row.connections.some(q=>q.personId===peer.id&&q.kind==='collaboration'&&q.sourceIds?.includes('dreamzero-paper-2026')))row.connections.push({personId:peer.id,name:peer.name,kind:'collaboration',relation:'collaborated-with',label:'DreamZero 공동연구',description:'2026년 36명 공동 논문에 함께 참여했으며, Yuke Zhu와 함께 네 Project Leads로 표기된다.',period:'2026',sourceIds:sourceRows.map(s=>s.id)});
  }
})();

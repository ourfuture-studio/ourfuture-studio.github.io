/* Paper-specific authorship and affiliations, loaded after the shared catalogue setup. */
(function(){
  'use strict';
  const entry=window.AtlasEntries.get('vjepa2');
  if(!entry?.content?.article)throw new Error('Load the V-JEPA 2 article before its records.');
  const events=window.TIMELINE_DATA,profiles=window.ATLAS_PEOPLE_PROFILES,backgrounds=window.ATLAS_PERSON_BACKGROUNDS;
  if(events.some(e=>e.id==='vjepa2'))throw new Error('Duplicate V-JEPA 2 event.');
  const event={id:'vjepa2',year:2025,track:'neural',visual:'network',mapGlyph:'world-model',...entry.record,content:entry.content};
  events.push(event);
  const sourceRows=[
    {id:'vjepa2-paper-2025',title:'Assran 외 · V-JEPA 2 · 2025 원논문',url:'https://arxiv.org/pdf/2506.09985v1#page=1',scope:'PDF p.1. 29명의 공동저자, 별표 Core Team, FAIR at Meta 소속 표기, Nicolas Ballas·Michael Rabbat 교신저자. 개별 구현 기여나 지도 관계를 뜻하지 않는다.'},
    {id:'vjepa21-paper-2026',title:'Mur-Labadia 외 · V-JEPA 2.1 · 2026 개정판',url:'https://arxiv.org/pdf/2603.14482v3#page=1',scope:'PDF p.1. 9명의 공동저자, 소속, Nicolas Ballas·Adrien Bardes 공동 마지막 저자 표기. 현재 직위와 전체 재직 기간은 이 자료로 추가하지 않는다.'}
  ];
  const selected=[
    {id:'adrien-bardes',name:'Adrien Bardes',role:'2025 Core Team 공동저자 · 2026 공동 마지막 저자',tagline:'영상의 가린 표현을 예측하고 위치별 특징을 보강하다',intro:'Adrien Bardes는 2025년 V-JEPA 2의 FAIR at Meta 소속 Core Team 공동저자다. 2026년 V-JEPA 2.1에서는 Nicolas Ballas와 공동 마지막 저자로 표시된다. 영상의 일부를 가리고 표현을 예측하는 학습에서, 보이는 위치와 중간층에도 학습 신호를 주어 장면의 위치별 정보를 보강하는 연구로 이어진다.'},
    {id:'nicolas-ballas',name:'Nicolas Ballas',role:'2025 Core Team·교신저자 · 2026 공동 마지막 저자',tagline:'영상 표현의 학습을 행동 예측과 계획으로 연결하다',intro:'Nicolas Ballas는 2025년 V-JEPA 2의 FAIR at Meta 소속 Core Team 공동저자이며 Michael Rabbat와 함께 교신저자로 명시된다. 2026년 V-JEPA 2.1에서는 Adrien Bardes와 공동 마지막 저자로 표시된다. 두 논문에서 영상의 표현 학습, 행동 조건부 예측과 계획, 장면의 위치별 특징 보강을 함께 다뤘다.'},
    {id:'yann-lecun',name:'Yann LeCun',role:'2025 Core Team 공동저자 · 2026 공동저자'}
  ];
  const work={id:'vjepa2',eventId:'vjepa2',year:2025,dateLabel:event.dateLabel,title:event.title,summary:event.summary,type:'영상 자기지도 학습·행동 조건부 세계모델',track:event.track,people:event.people,authorNote:event.authorNote,sources:event.sources,caveat:event.caveat,content:entry.content};
  for(const p of selected){
    let profile=profiles.find(q=>q.id===p.id);
    if(!profile){
      profile={id:p.id,name:p.name,nameKo:'',aliases:[],tags:['neural'],roles:['V-JEPA 2·2.1 공동연구',p.role],tagline:p.tagline,intro:p.intro,works:[]};
      profiles.push(profile);
    }
    if(!profile.works.some(w=>(w.eventId||w.id)==='vjepa2'))profile.works.push({...work});
    let row=backgrounds.find(q=>q.personId===p.id);
    if(!row){
      row={personId:p.id,origin:null,education:[],researchPlaces:[],background:'2025년 V-JEPA 2와 2026년 V-JEPA 2.1에서 FAIR at Meta 소속으로 영상 자기지도 학습을 공동연구했다. '+p.role+'. 영상에서 장면의 표현을 배우고, 행동의 결과를 예측하며, 위치별 정보를 보강하는 두 연구를 연결해 읽는다.',backgroundSourceIds:sourceRows.map(s=>s.id),connections:[],sources:[]};
      backgrounds.push(row);
    }
    row.sources=row.sources||[];
    for(const s of sourceRows)if(!row.sources.some(v=>v.id===s.id))row.sources.push({...s});
    row.connections=row.connections||[];
    row.researchPlaces=row.researchPlaces||[];
    if(!row.researchPlaces.some(r=>r.sourceIds?.includes('vjepa21-paper-2026'))){
      row.researchPlaces.push({institutionId:'meta-fair',name:'FAIR at Meta · V-JEPA 2·2.1 공동연구',period:'2025·2026 · 해당 논문의 소속 표기',note:p.role+'. 논문 당시의 공동연구 소속이며, 현재 직함이나 전체 재직 기간을 뜻하지 않는다.',sourceIds:sourceRows.map(s=>s.id)});
    }
    for(const peer of selected.filter(q=>q.id!==p.id)){
      if(!row.connections.some(q=>q.personId===peer.id&&q.kind==='collaboration'&&q.sourceIds?.includes('vjepa2-paper-2025'))){
        row.connections.push({personId:peer.id,name:peer.name,kind:'collaboration',relation:'collaborated-with',label:'V-JEPA 2·2.1 공동연구',description:'2025년 V-JEPA 2와 2026년 V-JEPA 2.1의 공동저자다. 전체 저자와 Core Team·교신·공동 마지막 저자 표기는 각 원문에서 구분한다. 이 연결은 지도 관계를 뜻하지 않는다.',period:'2025–2026',sourceIds:sourceRows.map(s=>s.id)});
      }
    }
  }
})();

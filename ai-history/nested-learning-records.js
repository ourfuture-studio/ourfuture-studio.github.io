/* Nested Learning: verified author backgrounds and paper-specific coauthorship. */
(function(){
  'use strict';
  const entry=window.AtlasEntries.get('nested-learning');
  if(!entry?.content?.article)throw new Error('Load the Nested Learning article before its records.');
  const events=window.TIMELINE_DATA,profiles=window.ATLAS_PEOPLE_PROFILES,backgrounds=window.ATLAS_PERSON_BACKGROUNDS;
  if(events.some(e=>e.id==='nested-learning'))throw new Error('Duplicate Nested Learning event.');
  const event={id:'nested-learning',year:2025,track:'neural',visual:'network',mapGlyph:'multirate',...entry.record,content:entry.content};
  events.push(event);
  const paper={id:'nested-learning-paper-2025',title:'Behrouz·Razaviyayn·Zhong·Mirrokni · Nested Learning · arXiv v1',url:'https://arxiv.org/pdf/2512.24695v1#page=1',scope:'52쪽 전체 원문의 첫쪽에 네 공동저자가 기록된다. 학회 연도는 NeurIPS 2025이며 arXiv v1은 2025-12-31 제출판이다. 공동저자 관계와 연구 내용을 확인하며 개인별 구현 분담이나 지도 관계를 추정하지 않는다. 개별 소속은 별도 NeurIPS 학회판 첫쪽을 근거로 삼는다.'};
  const affiliation={id:'nested-learning-camera-ready-2025',title:'NeurIPS 2025 · Nested Learning 학회판 첫쪽의 저자 소속',url:'https://proceedings.neurips.cc/paper_files/paper/2025/file/4309616aaed8e848009bc4a7ef73b493-Paper-Conference.pdf#page=1',scope:'35쪽 camera-ready의 첫쪽에서 네 저자 각각의 Google Research, USA 소속을 확인했다. 학회판의 Peiling Zhong 표기는 공식 서지·전체판의 Peilin Zhong으로 연결한다. 연구 내용·방법 쪽수는 별도의 52쪽 전체판을 사용한다.'};
  const blog={id:'nested-learning-google-blog-2025',title:'Google Research · Introducing Nested Learning',url:'https://research.google/blog/introducing-nested-learning-a-new-ml-paradigm-for-continual-learning/',scope:'2025-11-07 공식 해설. 글쓴이 Ali Behrouz는 당시 Student Researcher, Vahab Mirrokni는 VP and Google Fellow로 표기된다. acknowledgement에는 네 공동연구자가 기록된다. 후속 arXiv 제출일과 구분한다.'};
  const selected=[
    {
      id:'ali-behrouz',name:'Ali Behrouz',aliases:[],
      roles:['Nested Learning·HOPE 공동저자','기억·학습 규칙 연구'],
      tagline:'무엇을 언제 바꿔 배울지, 기억 구조와 학습 규칙을 함께 설계하다',
      intro:'Ali Behrouz는 Nested Learning·HOPE의 네 공동저자 중 한 명이다. 2025년 Google 공식 해설은 그를 Student Researcher로 소개한다. 이 연구는 현재 문맥에 빠르게 적응하는 기억, 과거 기울기를 저장하는 최적화기, 더 긴 간격으로 갱신되는 가중치를 같은 틀에서 읽으려 했다. 특정 구현 전체를 한 사람의 기여로 귀속하지 않는다.',
      bio:{id:'ali-behrouz-personal-bio',title:'Ali Behrouz · 개인 연구 소개',url:'https://alibehrouz.com/',scope:'2026-12-11 확인한 자기소개. Google Staff Research Scientist와 Cornell Computer Science 박사과정 재학을 함께 표기한다. UBC 컴퓨터과학 석사와 Margo Seltzer 지도, Sharif 컴퓨터공학 학사·수학 부전공을 확인했다. 현재 소개와 2025년 Student Researcher 역할을 구분한다.'},
      background:'Sharif University of Technology에서 컴퓨터공학 학사와 수학 부전공을 거쳤고, University of British Columbia에서 Margo Seltzer의 지도로 컴퓨터과학 석사학위를 받았다. 2026년 12월 확인한 개인 소개는 Cornell 컴퓨터과학 박사과정 재학과 Google 연구원 역할을 함께 기록한다. Nested Learning 논문 당시에는 Google Research 소속 공동저자로, 공식 해설에는 Student Researcher로 소개됐다.',
      education:[
        {name:'Sharif University of Technology',detail:'컴퓨터공학 학사 · 수학 부전공',period:'학부',sourceIds:['ali-behrouz-personal-bio']},
        {name:'University of British Columbia',detail:'컴퓨터과학 석사 · Margo Seltzer 지도',period:'석사 연구',sourceIds:['ali-behrouz-personal-bio']},
        {name:'Cornell University',detail:'컴퓨터과학 박사과정 재학 · 학위 취득으로 표시하지 않음',period:'2026-12-11 소개 기준',sourceIds:['ali-behrouz-personal-bio']}
      ],
      otherPlaces:[{institutionId:'cornell-university',name:'Cornell University · 컴퓨터과학 박사과정',period:'2026-12-11 소개 기준',note:'개인 홈페이지는 박사과정 재학으로 명시한다. Nested Learning의 논문 소속과는 별도 연구 배경이다.',sourceIds:['ali-behrouz-personal-bio']}]
    },
    {
      id:'meisam-razaviyayn',name:'Meisam Razaviyayn',aliases:[],
      roles:['Nested Learning·HOPE 공동저자','최적화 연구'],
      tagline:'학습 알고리즘의 목표와 갱신 규칙을 최적화 문제로 분석하다',
      intro:'Meisam Razaviyayn은 최적화와 기계학습을 연구하며, Nested Learning·HOPE의 네 공동저자 중 한 명이다. USC 공식 소개는 University of Minnesota에서의 전기공학 박사·수학 석사와 Google Research의 겸직 연구를 기록한다. 이 카드에서는 기억을 바꾸는 목적함수와 갱신 규칙을 여러 학습 수준으로 설명한 공동연구를 살펴본다.',
      bio:{id:'meisam-razaviyayn-usc-bio',title:'USC · Meisam Razaviyayn 공식 교수 소개',url:'https://ise.usc.edu/directory/faculty/profile/?fname=Meisam&lname=Razaviyayn',scope:'공식 교수 소개의 학위·연구 이력. University of Minnesota 전기공학 박사2014·수학 석사2013, Stanford 박사후연구와 Google Research 겸직을 확인했다. 지도교수 관계는 이 출처에서 확인하지 않았으므로 추가하지 않는다.'},
      background:'University of Minnesota에서 2013년 수학 석사, 2014년 전기공학 박사학위를 받았고 컴퓨터과학을 부전공했다. Stanford 박사후연구를 거쳐 USC에서 최적화와 기계학습을 연구한다. USC 공식 소개에는 Google Research 겸직이 기록되며, Nested Learning의 원논문은 Google Research 소속 공동저자로 명시한다.',
      education:[
        {name:'University of Minnesota',detail:'수학 석사',period:'2013',sourceIds:['meisam-razaviyayn-usc-bio']},
        {name:'University of Minnesota',detail:'전기공학 박사 · 컴퓨터과학 부전공',period:'2014',sourceIds:['meisam-razaviyayn-usc-bio']}
      ],
      otherPlaces:[
        {institutionId:'stanford-university',name:'Stanford University',period:'박사후연구',note:'USC 공식 교수 소개에 기록된 연구 이력. 시작·종료 연도는 이 소개에서 확인하지 않았다.',sourceIds:['meisam-razaviyayn-usc-bio']},
        {institutionId:'university-of-southern-california',name:'University of Southern California',period:'2026-12-11 공식 소개 기준',note:'최적화와 기계학습 연구. Google Research 겸직과 논문 당시 소속은 별도 근거로 구분한다.',sourceIds:['meisam-razaviyayn-usc-bio']}
      ]
    },
    {
      id:'peilin-zhong',name:'Peilin Zhong',aliases:['Peiling Zhong'],
      roles:['Nested Learning·HOPE 공동저자','알고리즘·최적화 연구'],
      tagline:'서로 다른 정보 흐름과 갱신 주기를 가진 학습 구조를 연구하다',
      intro:'Peilin Zhong은 알고리즘·최적화를 연구하며, Nested Learning·HOPE의 네 공동저자 중 한 명이다. Columbia의 개인 연구 소개는 2021년 박사학위 논문과 지도교수들을 기록한다. 이 카드에서는 모델 구조뿐 아니라 내부 목표·정보 흐름·갱신 주기를 나누어 기술한 공동연구를 읽는다.',
      bio:{id:'peilin-zhong-columbia-bio',title:'Peilin Zhong · Columbia 개인 연구 소개',url:'https://www.cs.columbia.edu/~peilin/',scope:'학위 논문2021년5월과 Columbia 박사학위, Alexandr Andoni·Clifford Stein·Mihalis Yannakakis 지도를 확인했다. Tsinghua IIIS Yao Class 학부 이력을 기록한다. 하단 generated2021-11-13인 소개이므로 여기에 적힌 직함을 2026년 현재 직위로 단정하지 않는다.'},
      background:'Tsinghua University의 IIIS Yao Class에서 학부 과정을 거쳤고, Columbia University에서 Alexandr Andoni·Clifford Stein·Mihalis Yannakakis의 지도로 박사학위를 받았다. 개인 연구 소개는 2021년 5월 학위 논문과 알고리즘·최적화 연구 배경을 기록한다. Nested Learning의 2025년 원논문은 Google Research 소속을 명시한다.',
      education:[
        {name:'Tsinghua University · IIIS Yao Class',detail:'학부 연구·학업 배경',period:'학부',sourceIds:['peilin-zhong-columbia-bio']},
        {name:'Columbia University',detail:'박사 · Alexandr Andoni·Clifford Stein·Mihalis Yannakakis 지도',period:'2021.05 · 학위 논문',sourceIds:['peilin-zhong-columbia-bio']}
      ],
      otherPlaces:[]
    },
    {
      id:'vahab-mirrokni',name:'Vahab Mirrokni',aliases:[],
      roles:['Nested Learning·HOPE 공동저자','Google 알고리즘·최적화 연구'],
      tagline:'기억 구조와 최적화 규칙을 함께 다루는 공동연구',
      intro:'Vahab Mirrokni는 Google에서 알고리즘·최적화 연구를 이끌어 왔으며 Nested Learning·HOPE의 네 공동저자 중 한 명이다. Google 공식 소개는 MIT 박사와 2008년 Google Research 합류를 기록한다. 2025년 공식 해설의 공동 글쓴이로, 학습 주기와 기억을 나누어 설계하려 한 관점을 설명했다.',
      bio:{id:'vahab-mirrokni-google-bio',title:'Google Research · Vahab Mirrokni 공식 소개',url:'https://research.google/people/mirrokni/',scope:'Google 공식 소개에서 MIT 박사2005, Sharif 학사2001, Google Research 합류2008을 확인했다. Microsoft Research·MIT·Amazon의 이전 연구 이력도 기록한다. 2025년 역할은 당시 공식 블로그의 VP and Google Fellow 표기를 별도 근거로 삼는다.'},
      background:'2001년 Sharif University of Technology에서 학사학위, 2005년 MIT에서 박사학위를 받았다. Microsoft Research·MIT·Amazon의 연구 이력을 거쳐 2008년 Google Research에 합류했다. 2025년 Nested Learning 공식 해설은 VP and Google Fellow로 소개하며, 원논문은 Google Research 소속 공동저자로 기록한다.',
      education:[
        {name:'Sharif University of Technology',detail:'학사',period:'2001',sourceIds:['vahab-mirrokni-google-bio']},
        {name:'Massachusetts Institute of Technology',detail:'박사',period:'2005',sourceIds:['vahab-mirrokni-google-bio']}
      ],
      otherPlaces:[]
    }
  ];
  const work={id:'nested-learning',eventId:'nested-learning',year:2025,dateLabel:event.dateLabel,title:event.title,summary:event.summary,type:'여러 학습 수준·기억 갱신·HOPE',track:event.track,people:event.people,authorNote:event.authorNote,sources:event.sources,caveat:event.caveat,content:entry.content};
  for(const p of selected){
    let profile=profiles.find(q=>q.id===p.id);
    if(!profile){profile={id:p.id,name:p.name,nameKo:'',aliases:p.aliases,tags:['neural'],roles:p.roles,tagline:p.tagline,intro:p.intro,works:[]};profiles.push(profile);}
    if(!profile.works.some(w=>(w.eventId||w.id)==='nested-learning'))profile.works.push({...work});
    let row=backgrounds.find(q=>q.personId===p.id);
    if(!row){row={personId:p.id,origin:null,education:p.education,researchPlaces:[],background:p.background,backgroundSourceIds:[p.bio.id,paper.id,affiliation.id,blog.id],connections:[],sources:[]};backgrounds.push(row);}
    row.sources=row.sources||[];
    for(const s of [paper,affiliation,blog,p.bio])if(!row.sources.some(v=>v.id===s.id))row.sources.push({...s});
    row.researchPlaces=row.researchPlaces||[];
    if(!row.researchPlaces.some(r=>r.sourceIds?.includes(affiliation.id)))row.researchPlaces.push({institutionId:'google',name:'Google Research · Nested Learning 공동연구',period:'2025 · 논문 당시 소속',note:'NeurIPS 학회판 첫쪽의 네 저자별 소속 표기. 개인별 구현 분담·지도 관계·2026년 현재 고용 상태를 추정하지 않는다.',sourceIds:[affiliation.id,blog.id]});
    for(const place of p.otherPlaces)if(!row.researchPlaces.some(r=>r.institutionId===place.institutionId&&r.period===place.period))row.researchPlaces.push({...place});
    row.connections=row.connections||[];
    for(const peer of selected.filter(q=>q.id!==p.id))if(!row.connections.some(q=>q.personId===peer.id&&q.kind==='collaboration'&&q.sourceIds?.includes(paper.id)))row.connections.push({personId:peer.id,name:peer.name,kind:'collaboration',relation:'collaborated-with',label:'Nested Learning·HOPE 공동연구',description:'Nested Learning 원논문의 네 공동저자로 함께 참여했다. 공동저자라는 확인 범위의 연결이며, 지도·수학 관계나 개인별 연구 분담을 의미하지 않는다.',period:'2025 · NeurIPS 학회 연도',sourceIds:[paper.id,blog.id]});
  }
})();

/* Sourced AlphaEvolve event and corresponding-author records. Loaded after the shared catalogue setup. */
(function(){
 'use strict';
 const entry=window.AtlasEntries.get('alphaevolve');if(!entry?.content?.article)throw new Error('Load the AlphaEvolve article before its records.');
 const events=window.TIMELINE_DATA,profiles=window.ATLAS_PEOPLE_PROFILES,backgrounds=window.ATLAS_PERSON_BACKGROUNDS;
 if(events.some(e=>e.id==='alphaevolve'))throw new Error('Duplicate AlphaEvolve event.');
 const event={id:'alphaevolve',year:2025,track:'hybrid',visual:'network',mapGlyph:'evolution',...entry.record,content:entry.content};events.push(event);
 const paper='https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/AlphaEvolve.pdf';
 const selected=[
  {id:'alexander-novikov',name:'Alexander Novikov',role:'초기 시스템 설계·구현, 최종 개발',tagline:'프로그램을 만들고 실제 평가 결과로 다음 탐색을 이끌다',intro:'2025년 AlphaEvolve 백서는 Alexander Novikov를 공동저자이자 교신저자로 기록한다. 원문의 기여 설명은 Matej Balog와 초기 버전을 설계·구현했고 최종 시스템 개발에도 참여했다고 명시한다. 이 카드에서는 언어모델의 코드 제안과 실행 가능한 검사기를 연결해, 평가 결과가 다음 프로그램 탐색을 바꾸는 발상을 읽는다.'},
  {id:'matej-balog',name:'Matej Balog',role:'초기 시스템 설계·구현, 최종 개발',tagline:'실행·평가할 수 있는 프로그램을 발견의 대상으로 삼다',intro:'2025년 AlphaEvolve 백서는 Matej Balog를 공동저자이자 교신저자로 기록한다. 원문은 Alexander Novikov와 초기 버전을 설계·구현했고 최종 시스템 개발에도 참여했다고 설명한다. 후보 코드의 그럴듯함과 실행했을 때의 정확성·비용을 나누어 검사하고, 이전 프로그램과 피드백을 다음 탐색에 재사용하는 연구다.'},
  {id:'pushmeet-kohli',name:'Pushmeet Kohli',role:'연구 프로그램 감독·조정',tagline:'학습한 모델과 검사 가능한 과제를 연결하는 공동연구',intro:'Pushmeet Kohli는 이 지도에 수록된 NS-CL과 AlphaFold2의 공동저자이며, 2025년 AlphaEvolve 백서의 공동저자·교신저자다. AlphaEvolve의 기여 설명에서는 연구 프로그램을 감독·조정한 역할을 명시한다. 장면의 개념, 단백질 구조, 프로그램 탐색은 서로 다른 과제다. 아래 기록에서 각 논문의 문제와 공동연구 기여를 구분해 읽는다.'}
 ];
 const work={id:'alphaevolve',eventId:'alphaevolve',year:2025,dateLabel:event.dateLabel,title:event.title,summary:event.summary,type:'프로그램 탐색·알고리즘 발견',track:event.track,people:event.people,authorNote:event.authorNote,sources:event.sources,caveat:event.caveat,content:entry.content};
 for(const p of selected){
  let profile=profiles.find(q=>q.id===p.id);
  if(!profile){profile={id:p.id,name:p.name,nameKo:'',aliases:[],tags:['hybrid'],roles:['2025 AlphaEvolve 공동연구',p.role],tagline:p.tagline,intro:p.intro,works:[]};profiles.push(profile);}
  if(!profile.works.some(w=>(w.eventId||w.id)==='alphaevolve'))profile.works.push({...work});
  let row=backgrounds.find(q=>q.personId===p.id);
  if(!row){row={personId:p.id,background:'2025년 Google DeepMind AlphaEvolve 백서에 명시된 공동연구와 역할을 기록한다. '+p.role+'.',backgroundSourceIds:['alphaevolve-2025'],education:[],researchPlaces:[{institutionId:'google-deepmind',name:'Google DeepMind',period:'2025년 백서의 연구 조직',note:'백서 첫 페이지 및 pp.22–23의 공동저자·기여 설명. 현재 직위와 전체 재직 기간을 뜻하지 않는다.',sourceIds:['alphaevolve-2025']}],connections:[],sources:[{id:'alphaevolve-2025',title:'Novikov 외 · AlphaEvolve 2025 백서',url:paper+'#page=22',scope:'PDF p.1 공동저자·교신저자, pp.22–23 기여 역할.'}]};backgrounds.push(row);}
  for(const peer of selected.filter(q=>q.id!==p.id))if(!row.connections.some(q=>q.personId===peer.id&&q.kind==='collaboration'))row.connections.push({personId:peer.id,name:peer.name,kind:'collaboration',relation:'collaborated-with',label:'AlphaEvolve 공동연구',description:'2025년 18명 공동 백서에 함께 참여했다. 기여 역할과 전체 저자 범위는 원문에서 구분한다.',period:'2025',sourceIds:['alphaevolve-2025']});
 }
})();

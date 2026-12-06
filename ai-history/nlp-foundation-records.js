/* Two paper-based work cards use the existing person/work route, without changing the three AI timeline tracks. */
(function(){
  'use strict';
  const profiles=window.ATLAS_PEOPLE_PROFILES;
  if(!Array.isArray(profiles))throw new Error('NLP foundation cards require the existing person catalogue.');
  const definitions=[
    {card:window.AtlasDistributionalCard,id:'zellig-harris',name:'Zellig S. Harris',nameKo:'젤리그 해리스',aliases:['Zellig Harris'],mapLabel:'분포 가설',glyph:'distribution',type:'언어학 논문',
      tagline:'단어가 나타나는 환경을 비교해 언어의 구조를 묻다',
      intro:'1954년 Distributional Structure의 저자다. 여기서는 언어 요소가 어떤 다른 요소와 어떤 위치에 나타나는지 비교하는 논의를 읽는다. 논문에 직접 연결된 연구 기록을 수록했다.'},
    {card:window.AtlasVectorSpaceCard,id:'gerard-salton',name:'Gerard Salton',nameKo:'제라드 샐턴',aliases:[],mapLabel:'벡터 공간 모델',glyph:'space',type:'정보검색 논문',
      tagline:'문서와 질의를 같은 용어 좌표에서 비교하다',
      intro:'1975년 A Vector Space Model for Automatic Indexing을 A. Wong·C. S. Yang과 함께 저술했다. 문서의 용어 가중치를 벡터로 표현하고 검색의 비교 기준을 기하학적으로 다루는 논문을 읽는다.'}
  ];
  for(const definition of definitions){
    const card=definition.card;
    if(!card?.id||!card.content?.article)throw new Error('A complete NLP foundation card must load before its author adapter.');
    const work={...card,type:definition.type,mapLabel:definition.mapLabel,nlpModel:{label:definition.mapLabel,category:'foundations',track:'foundations',glyph:definition.glyph}};
    const existing=profiles.find(profile=>profile.id===definition.id);
    if(existing){
      if(existing.works?.some(item=>item.id===card.id))throw new Error('Duplicate NLP foundation work: '+card.id);
      existing.works=[...(existing.works||[]),work];
      existing.tags=[...new Set([...(existing.tags||[]),'foundations'])];
    }else profiles.push({id:definition.id,name:definition.name,nameKo:definition.nameKo,aliases:definition.aliases,tags:['foundations'],tagline:definition.tagline,intro:definition.intro,works:[work]});
  }
  window.AtlasNlpFoundationRecords=Object.freeze({workIds:Object.freeze(definitions.map(definition=>definition.card.id)),personIds:Object.freeze(definitions.map(definition=>definition.id))});
})();

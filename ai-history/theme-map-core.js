/* Theme maps read the live research registry. They never infer new historical relationships. */
(function () {
  'use strict';
  const TRACKS=[
    {id:'foundations',label:'계산의 토대·다른 연구'},
    {id:'symbolic',label:'심볼릭 AI'},
    {id:'neural',label:'연결주의 AI'},
    {id:'hybrid',label:'결합 연구'},
    {id:'industry',label:'기업·인프라'}
  ];
  const TRACK_IDS=new Set(TRACKS.map(t=>t.id));
  const RELATION_KINDS=new Set(['advisor','collaboration','influence','cofounder','debate','institution']);
  const arr=value=>Array.isArray(value)?value:[];
  const text=value=>typeof value==='string'?value.trim():'';
  const unique=values=>[...new Set(values.filter(v=>typeof v==='string'&&v))];
  const number=value=>value===null||value===undefined||String(value).trim()===''?null:Number(value);
  const year=value=>{const n=number(value);return Number.isFinite(n)&&n>0&&n<=9999?Math.floor(n):null;};
  const fold=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const track=value=>TRACK_IDS.has(value)?value:'foundations';
  const hasArticle=value=>!!value?.content?.article;
  const compare=(a,b)=>(a.year??Infinity)-(b.year??Infinity)||String(a.label||a.nameKo||a.name||a.title||a.id).localeCompare(String(b.label||b.nameKo||b.name||b.title||b.id),'ko')||a.id.localeCompare(b.id);
  const canonicalId=record=>text(record?.eventId)||text(record?.id);
  function searchText(node){
    return fold([node.id,node.name,node.nameKo,node.title,node.label,node.summary,node.year,
      ...arr(node.aliases),...arr(node.tags),...arr(node.people),
      ...arr(node.works).flatMap(w=>[w.id,w.title,w.summary,w.year])].filter(v=>v!==undefined&&v!==null).join(' '));
  }
  function filter(nodes,options={}){
    const tokens=String(options.query||'').trim().split(/\s+/).map(fold).filter(Boolean);
    const from=year(options.fromYear),to=year(options.toYear),selectedTrack=text(options.track)||'all',scope=text(options.scope)||'all';
    return arr(nodes).filter(node=>{
      if(scope==='featured'&&!node.featured)return false;
      if(scope==='enhanced'&&!node.enhanced)return false;
      if(scope==='connected'&&!node.degree)return false;
      if(selectedTrack!=='all'&&node.track!==selectedTrack&&!arr(node.tags).includes(selectedTrack))return false;
      if(options.excludeIndustry&&node.track==='industry')return false;
      // The map places a person at the first documented work; date filters use that same year.
      if(from!==null&&(node.year===null||node.year<from))return false;
      if(to!==null&&(node.year===null||node.year>to))return false;
      return !tokens.length||tokens.every(token=>searchText(node).includes(token));
    }).slice().sort(compare);
  }
  function normalizeRelations(relations,peopleById,diagnostics){
    const grouped=new Map();
    for(const raw of arr(relations)){
      if(!raw||!RELATION_KINDS.has(raw.kind)||!arr(raw.sources).length)continue;
      let from=text(raw.fromPersonId||raw.fromId),to=text(raw.toPersonId||raw.toId);
      const directed=['advisor','influence'].includes(raw.kind);
      // Raw biography edges have a relation; graphEdges have already normalized their direction.
      if(['student-of','influenced-by'].includes(raw.relation))[from,to]=[to,from];
      if(!directed&&from>to)[from,to]=[to,from];
      if(!from||!to||from===to||!peopleById.has(from)||!peopleById.has(to)){
        diagnostics.skippedRelations.push({kind:raw.kind,fromId:from,toId:to});continue;
      }
      const id=[raw.kind,from,to].join(':');
      if(!grouped.has(id))grouped.set(id,{...raw,id,fromPersonId:from,toPersonId:to,fromId:from,toId:to,directed,sources:[],evidence:[]});
      const edge=grouped.get(id);
      for(const source of arr(raw.sources))if(!edge.sources.some(s=>s.url===source.url&&s.title===source.title))edge.sources.push(source);
      for(const item of arr(raw.evidence))edge.evidence.push(item);
      if(raw.description)edge.evidence.push({description:raw.description,period:raw.period||'',relation:raw.relation||''});
    }
    return [...grouped.values()].sort((a,b)=>a.id.localeCompare(b.id));
  }
  function build({events=[],profiles=[],relations=[],filters={}}={}){
    const diagnostics={skippedEvents:[],skippedProfiles:[],skippedWorks:[],skippedRelations:[],duplicateEvents:[],duplicateProfiles:[]};
    const eventById=new Map(),profileById=new Map(),technologyById=new Map();
    for(const e of arr(events)){
      const id=text(e?.id);if(!id){diagnostics.skippedEvents.push('missing-id');continue;}
      if(eventById.has(id)){diagnostics.duplicateEvents.push(id);continue;}eventById.set(id,e);
    }
    for(const p of arr(profiles)){
      const id=text(p?.id);if(!id){diagnostics.skippedProfiles.push('missing-id');continue;}
      if(profileById.has(id)){diagnostics.duplicateProfiles.push(id);continue;}profileById.set(id,p);
    }
    function technologyRecord(record,id,isTimeline,owner=null,work=null){
      const y=year(record.year),title=text(record.subtitle)||text(record.title)||id;
      const visualId=text(record.visualId)||text(record.content?.article?.visual?.id);
      const ownerEnhanced=owner&&(typeof owner.enhanced==='boolean'?owner.enhanced:arr(owner.works).some(hasArticle));
      return {id,title,label:title,mapLabel:text(record.mapLabel)||text(record.shortTitle),mapGlyph:record.mapGlyph??null,cnnModel:record.cnnModel??null,nlpModel:record.nlpModel??null,year:y,dateLabel:text(record.dateLabel),track:track(record.track),
        tags:unique([...arr(record.tags),track(record.track)]),summary:text(record.summary),
        people:unique(arr(record.people)),personIds:[],aliases:arr(record.aliases).slice(),
        visualId,visual:record.visual??null,content:record.content||null,sources:arr(record.sources).slice(),
        related:arr(record.related).slice(),isTimeline,featured:isTimeline,enhanced:hasArticle(record),
        recordCount:1,degree:0,eventId:isTimeline?id:text(work?.eventId)||null,
        personId:owner?.id||null,workId:work?.id||null,
        openTarget:isTimeline?{kind:'event',eventId:id}:{kind:'work',personId:owner?.id||null,workId:work?.id||id,eventId:text(work?.eventId)||null},
        _ownerEnhanced:!!ownerEnhanced};
    }
    for(const [id,e]of eventById)technologyById.set(id,technologyRecord(e,id,true));
    const people=[];
    for(const [id,p]of profileById){
      const workById=new Map();
      for(const w of arr(p.works)){
        const workId=canonicalId(w);if(!workId){diagnostics.skippedWorks.push({personId:id,reason:'missing-id'});continue;}
        const e=eventById.get(workId),merged=e?{...w,...e,id:w.id||e.id,eventId:e.id,title:w.title||e.subtitle||e.title}:w;
        if(!workById.has(workId))workById.set(workId,{...merged,canonicalId:workId,year:year(merged.year),track:track(merged.track)});
        let record=technologyById.get(workId);
        if(!record){record=technologyRecord(w,workId,false,p,w);technologyById.set(workId,record);}
        record.personIds=unique([...record.personIds,id]);
        record.people=unique([...record.people,...arr(w.people),text(p.name)||text(p.nameKo)||id]);
        const ownerEnhanced=typeof p.enhanced==='boolean'?p.enhanced:arr(p.works).some(hasArticle);
        if(!record.personId||(!record._ownerEnhanced&&ownerEnhanced)){
          record.personId=id;record.workId=text(w.id)||workId;record._ownerEnhanced=ownerEnhanced;
          if(!record.isTimeline)record.openTarget={kind:'work',personId:id,workId:text(w.id)||workId,eventId:text(w.eventId)||null};
        }
        if(!record.isTimeline&&hasArticle(w)&&!record.enhanced){
          record.content=w.content;record.enhanced=true;record.visualId=text(w.content?.article?.visual?.id)||record.visualId;
        }
      }
      const works=[...workById.values()].sort((a,b)=>(a.year??Infinity)-(b.year??Infinity)||a.canonicalId.localeCompare(b.canonicalId));
      const first=works.find(w=>w.year!==null),tags=unique([...arr(p.tags),...works.map(w=>w.track)]);
      const name=text(p.name)||text(p.nameKo)||id,nameKo=text(p.nameKo),y=first?.year??year(p.year);
      const representativeTrack=first?.track||tags.find(t=>TRACK_IDS.has(t))||'foundations';
      people.push({id,name,nameKo,label:nameKo||name,aliases:arr(p.aliases).slice(),year:y,
        track:representativeTrack,tags,summary:text(p.tagline)||text(p.intro)||first?.summary||'',
        works,recordCount:works.length,degree:0,relations:[],featured:!!(p.focus||p.featured),
        enhanced:typeof p.enhanced==='boolean'?p.enhanced:works.some(hasArticle),
        openTarget:{kind:'person',personId:id}});
    }
    const peopleById=new Map(people.map(p=>[p.id,p]));
    const typedRelations=normalizeRelations(relations,peopleById,diagnostics);
    for(const edge of typedRelations){peopleById.get(edge.fromId).relations.push(edge);peopleById.get(edge.toId).relations.push(edge);}
    for(const p of people)p.degree=new Set(p.relations.flatMap(e=>[e.fromId,e.toId]).filter(id=>id!==p.id)).size;
    const technology=[...technologyById.values()].map(record=>{const {_ownerEnhanced,...publicRecord}=record;return publicRecord;}).sort(compare);
    const reading=new Map();
    for(const record of technology)for(const target of record.related){
      const targetId=typeof target==='string'?target:text(target?.eventId)||text(target?.id);
      if(!technologyById.has(targetId)||targetId===record.id)continue;
      const [fromId,toId]=[record.id,targetId].sort(),id=['related',fromId,toId].join(':');
      if(!reading.has(id))reading.set(id,{id,kind:'related',directed:false,fromId,toId,fromEventId:fromId,toEventId:toId,label:'함께 읽을 연구'});
    }
    const technologyRelations=[...reading.values()].sort((a,b)=>a.id.localeCompare(b.id));
    const adjacency=new Map(technology.map(t=>[t.id,new Set()]));
    for(const edge of technologyRelations){adjacency.get(edge.fromId).add(edge.toId);adjacency.get(edge.toId).add(edge.fromId);}
    for(const record of technology)record.degree=adjacency.get(record.id).size;
    people.sort(compare);
    const visiblePeople=filter(people,filters.people||filters),visibleTechnology=filter(technology,filters.technology||filters);
    const visiblePeopleIds=new Set(visiblePeople.map(p=>p.id)),visibleTechnologyIds=new Set(visibleTechnology.map(t=>t.id));
    const years=[...people,...technology].map(n=>n.year).filter(n=>n!==null);
    return {people:visiblePeople,technology:visibleTechnology,
      relations:typedRelations.filter(e=>visiblePeopleIds.has(e.fromId)&&visiblePeopleIds.has(e.toId)),
      technologyRelations:technologyRelations.filter(e=>visibleTechnologyIds.has(e.fromId)&&visibleTechnologyIds.has(e.toId)),
      allPeople:people,allTechnology:technology,allRelations:typedRelations,allTechnologyRelations:technologyRelations,
      years:{min:years.length?Math.min(...years):null,max:years.length?Math.max(...years):null},
      counts:{people:people.length,technology:technology.length,relations:typedRelations.length,
        visiblePeople:visiblePeople.length,visibleTechnology:visibleTechnology.length},tracks:TRACKS.map(t=>({...t})),diagnostics};
  }
  function layout(nodes,options={}){
    const positive=(value,fallback)=>{const n=number(value);return Number.isFinite(n)&&n>0?n:fallback;};
    const columns=Math.max(1,Math.floor(positive(options.columns,3))),cardWidth=positive(options.cardWidth,320),cardHeight=positive(options.cardHeight,140);
    const gapX=positive(options.gapX,40),gapY=positive(options.gapY,34),paddingX=positive(options.paddingX,80),paddingY=positive(options.paddingY,24),eraHeader=positive(options.eraHeader,52),eraSize=Math.max(1,Math.floor(positive(options.eraSize,10)));
    const width=Math.max(positive(options.width,1200),paddingX*2+columns*cardWidth+(columns-1)*gapX),groups=new Map(),groupBy=text(options.groupBy),groupOrder=new Map(arr(options.groupOrder).map((key,i)=>[key,i]));
    for(const node of arr(nodes).slice().sort(compare)){
      const y=year(node.year),start=y===null?null:Math.floor(y/eraSize)*eraSize,key=groupBy?text(node[groupBy])||'other':start===null?'undated':String(start);
      if(!groups.has(key))groups.set(key,{id:key,label:groupBy?(options.groupLabels?.[key]||key):start===null?'연도 미상':eraSize===10?start+'년대':start+'–'+(start+eraSize-1),fromYear:groupBy?null:start,toYear:groupBy?null:start===null?null:start+eraSize-1,nodes:[]});
      const group=groups.get(key);group.nodes.push(node);if(groupBy&&y!==null){group.fromYear=group.fromYear===null?y:Math.min(group.fromYear,y);group.toYear=group.toYear===null?y:Math.max(group.toYear,y);}
    }
    const placed=[],eras=[];let atY=paddingY;
    for(const group of [...groups.values()].sort((a,b)=>(groupBy?(groupOrder.get(a.id)??Infinity)-(groupOrder.get(b.id)??Infinity):0)||((a.fromYear??Infinity)-(b.fromYear??Infinity))||a.id.localeCompare(b.id))){
      const positions=[];
      if(options.laneByTrack){
        const laneCounts=Array(columns).fill(0);
        for(const node of group.nodes){const lane=columns===1?0:(node.track==='symbolic'?0:node.track==='hybrid'||node.track==='industry'?Math.min(2,columns-1):Math.min(1,columns-1));positions.push({node,column:lane,row:laneCounts[lane]++});}
      }else group.nodes.forEach((node,i)=>positions.push({node,column:i%columns,row:Math.floor(i/columns)}));
      const rows=positions.length?Math.max(...positions.map(p=>p.row))+1:0;
      const height=eraHeader+rows*cardHeight+Math.max(0,rows-1)*gapY+paddingY;
      eras.push({id:group.id,label:group.label,fromYear:group.fromYear,toYear:group.toYear,y:atY,height,count:group.nodes.length});
      for(const p of positions)placed.push({...p.node,x:paddingX+p.column*(cardWidth+gapX),y:atY+eraHeader+p.row*(cardHeight+gapY),width:cardWidth,height:cardHeight,era:group.id});
      atY+=height;
    }
    return {width,height:Math.max(paddingY*2,atY),nodes:placed,eras,columns,cardWidth,cardHeight,gapX,gapY,paddingX,paddingY,eraHeader,eraSize};
  }
  window.AtlasThemeMapCore=Object.freeze({build,filter,layout,fold,tracks:TRACKS.map(t=>Object.freeze({...t}))});
})();

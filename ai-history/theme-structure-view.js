/* Shared catalogue/selection UI for structure themes. Drawings remain theme-specific. */
(function(){
  'use strict';
  const arr=value=>Array.isArray(value)?value:[];
  const value=(option,row,fallback)=>typeof option==='function'?option(row):option??fallback;
  const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
  function create(config={}){
    const type=String(config.type||'structure').replace(/[^a-z0-9-]/g,'')||'structure';
    const metadataKey=config.metadataKey||type+'Model';
    const noun=config.noun||'모델';
    const colors=config.stageColors||{},labels=config.stageLabels||{};
    const draw=row=>{const drawing=config.glyph?config.glyph(row):el('span','','구조 요약');drawing.classList?.add('tm-cnn-glyph','tm-structure-glyph');return drawing;};
    function build(options={}){
      const technology=arr(options.technology),data=config.getData?.()||{};
      const models=arr(options.models??data.models),edges=arr(options.edges??data.edges),filters=options.filters||{};
      const targets=new Map(technology.map(row=>[row.id,row])),catalogue=new Map();
      for(const item of models)if(item?.id&&!catalogue.has(item.id))catalogue.set(item.id,item);
      for(const row of technology)if(row[metadataKey]&&!catalogue.has(row.id))catalogue.set(row.id,{...row[metadataKey],id:row.id,targetId:row.id,year:row.year,track:row[metadataKey].track||row.track});
      const all=[...catalogue.values()].map(item=>{
        const label=item.label||item.id;
        return {...item,title:label,label,track:item.track||(item.category==='foundations'?'foundations':'neural'),summary:item.idea,
          aliases:[...arr(item.aliases),item.family,item.representation,item.architecture,item.dateLabel,item.category,
            value(config.nodeMeta,item,''),...arr(item.stages).map(stage=>stage.label)].filter(Boolean),
          target:targets.get(item.targetId)||null};
      });
      const rows=window.AtlasThemeMapCore.filter(all,{...filters,scope:'all'}).filter(row=>filters.scope==='linked'?!!row.target:config.scopeFilter?config.scopeFilter(row,filters.scope||'all'):true);
      const ids=new Set(rows.map(row=>row.id));
      const connections=edges.filter(edge=>ids.has(edge.fromId)&&ids.has(edge.toId)&&arr(edge.sources).some(source=>/^https?:\/\//.test(source.url||''))).map(edge=>({...edge,
        kind:type+(edge.kind==='citation'?'-citation':'-comparison'),directed:edge.kind==='citation',evidence:[{description:edge.description||edge.label}]}));
      return {all,rows,edges:connections};
    }
    function renderNode(row,{selected,onSelect}={}){
      const button=el('button','tm-node tm-cnn-node tm-structure-node'+(type==='cnn'?'':' tm-'+type+'-node'));button.type='button';
      button.dataset.themeNode=row.id;button.dataset.track=row.track||'neural';button.dataset.structureType=type;
      Object.assign(button.style,{left:row.x+'px',top:row.y+'px',width:row.width+'px',height:row.height+'px'});
      button.setAttribute('aria-label',`${type.toUpperCase()} ${noun} ${row.label} · ${row.year} · ${value(config.actionLabel,row,'구조 보기')}`);
      button.setAttribute('aria-pressed',String(!!selected));button.setAttribute('aria-controls','tm-structure-inspector');
      const meta=el('span','tm-cnn-node-meta tm-structure-node-meta',row.year+' · '+value(config.nodeMeta,row,row.family||''));
      const title=el('strong','tm-cnn-node-title tm-structure-node-title',row.mapLabel||row.label),note=el('span','tm-cnn-node-note tm-structure-node-note',(row.family||'')+(row.target?' · 상세 카드 연결':''));
      button.append(meta,title,draw(row),note);button.title=row.idea||row.representation||'';
      button.addEventListener('click',()=>onSelect?.(row));return button;
    }
    function inspector(host,row,{onOpenWork}={}){
      host.replaceChildren();host.hidden=!row;if(!row)return;host.dataset.model=row.id;host.dataset.structureType=type;
      const eyebrow=el('p','tm-cnn-inspector-meta',row.dateLabel||String(row.year));const title=el('h4','tm-cnn-inspector-title',row.label);title.setAttribute('aria-live','polite');
      host.append(eyebrow,title,el('p','tm-cnn-idea',row.idea));
      if(row.representation&&row.representation!==row.architecture)host.append(el('h5','','표현의 대상'),el('p','tm-cnn-representation',row.representation));
      const figure=el('figure','tm-cnn-block');figure.append(draw(row),el('figcaption','',value(config.figureCaption,row,'원문에서 재구성한 요약 · 전체 세부 연산을 모두 표시한 그림은 아닙니다')));host.append(figure);
      host.append(el('h5','',value(config.sectionTitle,row,'전체 구조')),el('p','tm-cnn-architecture',row.architecture||row.representation||''));
      const list=el('ol','tm-cnn-stages');for(const stage of arr(row.stages)){
        const item=el('li');item.style.setProperty('--cnn-stage-color',colors[stage.kind]||colors.conv||'var(--tm-accent)');
        item.append(el('strong','',stage.label+(stage.repeat>1?' × '+stage.repeat:'')),el('span','',value(labels[stage.kind],row,'구조 블록')));list.append(item);
      }host.append(list);
      if(row.limitation)host.append(el('p','tm-cnn-limitation',row.limitation));
      if(row.target){
        const button=el('button','tm-cnn-open-detail','기존 상세 카드 열기');button.type='button';button.addEventListener('click',()=>onOpenWork?.(row.target));host.append(button);
        if(window.AtlasPaperArchitecture?.keyForRecord(row.target)){
          const detail=el('details','tm-cnn-original');detail.append(el('summary','',value(config.originalSummary,row,'원문 그림 보기')));let mounted=false;
          detail.addEventListener('toggle',()=>{if(detail.open&&!mounted){
            mounted=true;const section=window.AtlasPaperArchitecture.mountForRecord(detail,row.target);
            const viewer=section?.querySelector('.paper-architecture-viewer'),toggle=section?.querySelector('[aria-controls]');
            if(viewer){viewer.id='tm-'+type+'-'+viewer.id;if(toggle)toggle.setAttribute('aria-controls',viewer.id);}
          }});host.append(detail);
        }
      }else host.append(el('p','tm-cnn-detail-status',type==='cnn'?'이 모델은 현재 구조 요약과 원문으로 읽을 수 있습니다.':'이 항목은 현재 표현·학습 방식의 요약과 원문으로 읽을 수 있습니다.'));
      const references=el('div','tm-cnn-references');references.append(el('h5','','근거 원문'));
      for(const reference of arr(row.sources)){
        if(!/^https?:\/\//.test(reference.url||''))continue;
        const link=el('a','',reference.title||'원문');link.href=reference.url;link.target='_blank';link.rel='noopener noreferrer';references.append(link);
        if(reference.location)references.append(el('span','',reference.location));
      }host.append(references);
    }
    return Object.freeze({build,renderNode,inspector});
  }
  window.AtlasStructureView=Object.freeze({create});
})();

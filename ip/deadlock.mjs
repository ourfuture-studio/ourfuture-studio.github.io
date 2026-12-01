import {SCENARIOS,snapshots,waitingEdges,describe} from './deadlock-model.mjs?v=b7e551c12f55';
const root=document.querySelector('[data-deadlock]');
if(root) {
  let selected='opposite',step=0,states=snapshots(selected);
  const text=(name,value)=>{root.querySelector(`[data-out="${name}"]`).textContent=value;};
  const actionName=action=>`${action.tx} · ${action.kind==='commit'?'COMMIT':`${action.object} 잠금 요청`}`;
  function render() {
    const scenario=SCENARIOS[selected],state=states[step],edges=waitingEdges(state),status=describe(state);
    text('intro',scenario.intro);text('step',`${step} / ${scenario.actions.length} 단계`);
    text('status',status.title);text('reason',status.detail);text('message',state.message);
    root.querySelector('[data-status]').dataset.status=status.kind;
    root.querySelector('[data-action="next"]').disabled=step===states.length-1;
    root.querySelector('[data-action="prev"]').disabled=step===0;
    root.querySelector('[data-action="finish"]').disabled=step===states.length-1;
    root.querySelectorAll('[data-scenario]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.scenario===selected)));
    for(const object of ['A','B'])text('owner-'+object,scenario.objects.includes(object)?(state.owners[object]||'아무도 보유하지 않음'):'이번 예제에서 미사용');
    for(const tx of ['T1','T2']) {
      const held=['A','B'].filter(object=>state.owners[object]===tx);
      text('holds-'+tx,held.length?held.join(' · '):'없음');
      const wait=state.waiting[tx];
      text('waits-'+tx,wait?(state.owners[wait]?`${wait} 필요 · ${state.owners[wait]}의 잠금 해제 대기`:`${wait} 요청을 이어갈 수 있음`):'없음');
      text('state-'+tx,state.done[tx]?'커밋 완료':wait?(state.owners[wait]?'대기 중':'재개 가능'):'진행 가능');
    }
    const list=root.querySelector('[data-schedule]');list.replaceChildren();
    scenario.actions.forEach((action,index)=>{
      const item=document.createElement('li');item.textContent=actionName(action);
      if(index<step)item.dataset.executed='true';
      if(index===step-1)item.setAttribute('aria-current','step');
      list.append(item);
    });
    const edgeList=root.querySelector('[data-edges]');edgeList.replaceChildren();
    if(!edges.length){const item=document.createElement('li');item.textContent='대기 간선 없음';edgeList.append(item);}
    for(const edge of edges){const item=document.createElement('li');item.textContent=`${edge.from} → ${edge.to}: ${edge.object}의 잠금 해제를 기다림`;edgeList.append(item);}
    const top=edges.find(e=>e.from==='T1'),bottom=edges.find(e=>e.from==='T2');
    const line= (edge,position)=>edge?`<path d="${position==='top'?'M 108 88 Q 180 18 252 88':'M 252 142 Q 180 212 108 142'}" class="lock-edge" marker-end="url(#lock-arrow)"/><text x="180" y="${position==='top'?34:201}" class="lock-edge-label">${edge.from} → ${edge.to} · ${edge.object} 필요</text>`:'';
    root.querySelector('[data-graph]').innerHTML=`<svg viewBox="0 0 360 225" role="img" aria-labelledby="lock-graph-title"><title id="lock-graph-title">${edges.length?edges.map(e=>`${e.from}: ${e.object} 때문에 ${e.to}의 잠금 해제를 기다림`).join('. '):'T1과 T2 사이 대기 간선 없음'}</title><defs><marker id="lock-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#946000"/></marker></defs>${line(top,'top')}${line(bottom,'bottom')}<circle cx="80" cy="115" r="38" class="lock-node"/><circle cx="280" cy="115" r="38" class="lock-node"/><text x="80" y="122" class="lock-node-label">T1</text><text x="280" y="122" class="lock-node-label">T2</text></svg>`;
  }
  root.querySelectorAll('[data-scenario]').forEach(button=>button.addEventListener('click',()=>{selected=button.dataset.scenario;states=snapshots(selected);step=0;render();}));
  root.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{
    const action=button.dataset.action;
    if(action==='next')step=Math.min(states.length-1,step+1);
    if(action==='prev')step=Math.max(0,step-1);
    if(action==='reset')step=0;
    if(action==='finish')step=states.length-1;
    render();
  }));
  render();
}

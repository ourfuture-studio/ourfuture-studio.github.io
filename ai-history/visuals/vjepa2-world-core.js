/* Authored coordinate examples, not V-JEPA weights or robot control. */
(function(){
  'use strict';
  const scenes={straight:[[1,2],[2,2],[3,2],[4,2]],turn:[[1,2],[2,2],[2,3],[2,4]]};
  const actions=[{id:'right',label:'오른쪽',delta:[1,0]},{id:'up',label:'위쪽',delta:[0,1]},{id:'left',label:'왼쪽',delta:[-1,0]},{id:'down',label:'아래쪽',delta:[0,-1]},{id:'wait',label:'유지',delta:[0,0]}];
  const copy=p=>p.slice(),clamp=x=>Math.max(0,Math.min(4,x));
  const point=p=>{if(!Array.isArray(p)||p.length!==2||p.some(x=>!Number.isFinite(x)||x<0||x>4))throw new Error('Expected two coordinates between 0 and 4.');return copy(p);};
  const l1=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
  function masked({scene='straight',hidden=2}={}){
    if(!scenes[scene]||![1,2].includes(hidden))throw new Error('Unknown scene or mask.');
    const frames=scenes[scene].map(copy),visibleCount=4-hidden,a=frames[visibleCount-2],b=frames[visibleCount-1],velocity=b.map((v,i)=>v-a[i]);
    const rows=frames.slice(visibleCount).map((target,i)=>{const prediction=b.map((v,j)=>v+velocity[j]*(i+1));return {frame:visibleCount+i+1,prediction,target:copy(target),absolute:prediction.map((v,j)=>Math.abs(v-target[j])),error:l1(prediction,target)};});
    return {scene,hidden,frames,visibleCount,velocity,rows,loss:rows.reduce((sum,r)=>sum+r.error,0)/(2*hidden),denominator:2*hidden};
  }
  function transition(position,actionId,step=1){
    const p=point(position),a=actions.find(a=>a.id===actionId);if(!a||![1,0.5].includes(step))throw new Error('Unknown action or step.');
    return p.map((v,i)=>clamp(v+step*a.delta[i]));
  }
  function plan({position=[1,1],goal=[3,2],horizon=3,step=1}={}){
    const p=point(position),g=point(goal);if(![1,3].includes(horizon)||![1,0.5].includes(step))throw new Error('Unknown horizon or model step.');
    const ranked=[];
    function walk(path,sequence){if(sequence.length===horizon){const last=path[path.length-1];ranked.push({sequence:sequence.slice(),path:path.map(copy),final:copy(last),cost:l1(last,g),movement:sequence.filter(a=>a!=='wait').length,index:ranked.length});return;}
      for(const a of actions)walk([...path,transition(path[path.length-1],a.id,step)],[...sequence,a.id]);}
    walk([p],[]);ranked.sort((a,b)=>a.cost-b.cost||a.movement-b.movement||a.index-b.index);
    return {position:p,goal:g,horizon,step,candidateCount:ranked.length,currentCost:l1(p,g),ranked,best:ranked[0]};
  }
  function advance(options={}){
    const before=plan(options),action=before.best.sequence[0],predictedNext=copy(before.best.path[1]),actualNext=transition(before.position,action,1),after=plan({...options,position:actualNext});
    return {before,action,predictedNext,actualNext,modelError:l1(predictedNext,actualNext),actualCost:l1(actualNext,before.goal),after};
  }
  window.AtlasVjepa2Core=Object.freeze({masked,plan,advance,transition,l1,actions:actions.map(a=>({...a,delta:copy(a.delta)}))});
})();

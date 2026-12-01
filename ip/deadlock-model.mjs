/** Exclusive locks on two distinct single-owner objects; no DB connection. */
const lock = (tx,object) => Object.freeze({tx,kind:'lock',object});
const commit = tx => Object.freeze({tx,kind:'commit'});
export const SCENARIOS = Object.freeze({
  opposite: Object.freeze({label:'서로 반대 순서', objects:['A','B'],
    intro:'T1은 A를, T2는 B를 먼저 잡습니다. 각자 상대가 가진 객체를 요구하면 어떻게 될까요?',
    actions:Object.freeze([lock('T1','A'),lock('T2','B'),lock('T1','B'),lock('T2','A')])}),
  ordered: Object.freeze({label:'둘 다 A부터', objects:['A','B'],
    intro:'두 거래 모두 A 다음 B 순서로 요청합니다. T2가 기다리는 동안 T1은 B를 잡고 커밋할 수 있습니다.',
    actions:Object.freeze([lock('T1','A'),lock('T2','A'),lock('T1','B'),commit('T1'),lock('T2','A'),lock('T2','B'),commit('T2')])}),
  single: Object.freeze({label:'객체 A 하나만', objects:['A'],
    intro:'두 거래 모두 A 하나만 사용합니다. 잠금이 풀리기를 기다리는 것만으로 교착이라고 할 수 있을까요?',
    actions:Object.freeze([lock('T1','A'),lock('T2','A'),commit('T1'),lock('T2','A'),commit('T2')])}),
});
export function initialState() {
  return {owners:{A:null,B:null},waiting:{T1:null,T2:null},done:{T1:false,T2:false},step:0,message:'아직 잠금을 요청하지 않았습니다.'};
}
export function waitingEdges(state) {
  return ['T1','T2'].flatMap(tx=>{
    const object=state.waiting[tx],owner=object&&state.owners[object];
    return owner&&owner!==tx ? [{from:tx,to:owner,object}] : [];
  });
}
export function hasCycle(edges) {
  const visiting=new Set(),finished=new Set();
  function visit(node) {
    if(visiting.has(node))return true;
    if(finished.has(node))return false;
    visiting.add(node);
    for(const edge of edges.filter(e=>e.from===node))if(visit(edge.to))return true;
    visiting.delete(node);finished.add(node);return false;
  }
  return edges.some(edge=>visit(edge.from));
}
export function advance(state,action) {
  const {tx,kind,object}=action;
  if(!['T1','T2'].includes(tx)||!['lock','commit'].includes(kind))throw new Error('지원하지 않는 동작');
  if(state.done[tx])throw new Error('완료한 거래는 다시 진행할 수 없습니다.');
  if(hasCycle(waitingEdges(state)))throw new Error('교착 상태에서 탐지·중단 없이 다음 명령으로 진행할 수 없습니다.');
  if(state.waiting[tx]&&(kind!=='lock'||state.waiting[tx]!==object))throw new Error('대기 중인 요청부터 이어가야 합니다.');
  const next=structuredClone(state);next.step++;
  if(kind==='commit') {
    for(const name of ['A','B'])if(next.owners[name]===tx)next.owners[name]=null;
    next.done[tx]=true;
    next.message=`${tx}: 커밋하여 가진 잠금을 모두 놓았습니다. 대기 요청의 획득은 다음 단계에서 확인합니다.`;
  } else {
    if(!['A','B'].includes(object))throw new Error('지원하지 않는 객체');
    const owner=state.owners[object];
    if(owner&&owner!==tx) {
      next.waiting[tx]=object;
      next.message=`${tx}: ${object}의 잠금을 요청했지만 ${owner}의 보유가 끝날 때까지 기다립니다. 기존에 가진 잠금은 유지합니다.`;
    } else {
      next.owners[object]=tx;next.waiting[tx]=null;
      next.message=`${tx}: ${object}의 배타 잠금을 획득했습니다.`;
    }
  }
  return next;
}
export function snapshots(key) {
  const scenario=SCENARIOS[key];if(!scenario)throw new Error('알 수 없는 예제');
  const states=[initialState()];
  for(const action of scenario.actions)states.push(advance(states.at(-1),action));
  return states;
}
export function describe(state) {
  const edges=waitingEdges(state);
  if(hasCycle(edges))return {kind:'deadlock',title:'교착 · 서로의 잠금이 풀리기를 기다림',detail:'T1 → T2 → T1의 순환입니다. 이 모형에서 어느 거래도 다음 명령으로 진행할 수 없습니다.'};
  if(state.done.T1&&state.done.T2)return {kind:'complete',title:'완료 · 두 거래 모두 커밋',detail:'가진 잠금을 모두 놓았고 남은 대기 요청이 없습니다.'};
  if(edges.length)return {kind:'waiting',title:'대기 · 아직 교착은 아님',detail:`${edges[0].from}의 요청은 대기 중이지만 ${edges[0].to}의 실행은 계속될 수 있습니다. 대기 그래프에 순환이 없습니다.`};
  if(state.waiting.T1||state.waiting.T2)return {kind:'ready',title:'잠금 해제 · 대기 요청을 이어갈 수 있음',detail:'대상 객체를 가진 거래가 없어졌습니다. 다음 단계에서 대기하던 잠금을 획득합니다.'};
  return {kind:'running',title:'진행 중 · 순환 대기 없음',detail:'아직 다른 거래의 잠금을 기다리는 간선이 없습니다.'};
}

/* Exact arithmetic on authored scalars. No video model, trained velocity field or robot is executed. */
(function(){
  'use strict';
  const examples={right:{initial:1,video:[2,3,4],actions:[1,1,1]},left:{initial:4,video:[3,2,1],actions:[-1,-1,-1]}};
  const videoNoise=[0.8,-0.2,0.4],actionNoise=[-0.4,0.9,-0.8];
  const finite=(n,label)=>{if(!Number.isFinite(n))throw new Error('Invalid '+label);return n;};
  function flow({direction='right',t=0.5,bias=0}={}){
    if(!examples[direction]||!Number.isFinite(t)||t<0||t>1||![0,0.5].includes(bias))throw new Error('Unknown flow setting.');
    const example=examples[direction],rows=[];
    for(const[modality,clean,noise]of[['video',example.video,videoNoise],['action',example.actions,actionNoise]])for(let i=0;i<clean.length;i++){
      const targetVelocity=clean[i]-noise[i],predictedVelocity=targetVelocity+(modality==='action'?bias:0),mixed=t*clean[i]+(1-t)*noise[i];
      rows.push({modality,index:i+1,noise:noise[i],clean:clean[i],mixed,targetVelocity,predictedVelocity,squaredError:(predictedVelocity-targetVelocity)**2,distanceSquared:(mixed-clean[i])**2});
    }
    return {direction,t,bias,initial:example.initial,video:example.video.slice(),actions:example.actions.slice(),rows,velocityMSE:rows.reduce((s,r)=>s+r.squaredError,0)/rows.length,mixtureMSE:rows.reduce((s,r)=>s+r.distanceSquared,0)/rows.length,denominator:rows.length};
  }
  function feedback({actual=1,context=1,goal=4,gain=0.5,mode='observed'}={}){
    finite(actual,'actual');finite(context,'context');finite(goal,'goal');
    if(actual<0||actual>4||context<0||context>4||goal<0||goal>4||![0.5,1].includes(gain)||!['observed','predicted'].includes(mode))throw new Error('Unknown feedback setting.');
    const command=Math.max(-1,Math.min(1,goal-context)),predictedNext=context+command,observedNext=Math.max(0,Math.min(4,actual+gain*command));
    return {mode,gain,goal,actual,context,command,predictedNext,observedNext,nextContext:mode==='observed'?observedNext:predictedNext,predictionError:Math.abs(predictedNext-observedNext),goalDistance:Math.abs(goal-observedNext)};
  }
  function compareFeedback({gain=0.5,rounds=1}={}){
    if(!Number.isInteger(rounds)||rounds<0||rounds>8)throw new Error('Expected zero to eight chunks.');
    const results={};
    for(const mode of['observed','predicted']){let actual=1,context=1;const history=[];for(let i=0;i<rounds;i++){const row=feedback({actual,context,gain,mode});history.push(row);actual=row.observedNext;context=row.nextContext;}results[mode]={actual,context,history,next:feedback({actual,context,gain,mode})};}
    return {gain,rounds,...results};
  }
  window.AtlasDreamZeroCore=Object.freeze({flow,feedback,compareFeedback});
})();

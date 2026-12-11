/* Authored scalar memory and normalized momentum examples. No HOPE weights or benchmarks. */
(function(){
  'use strict';
  const streams={steady:[1,1,1,1,1,1,1,1],switch:[1,1,1,1,-1,-1,-1,-1]};
  const gradients={blocks:[1,1,-1,-1],alternate:[1,-1,1,-1]};
  function level(values,period,eta,steps){
    let weight=0,updates=0;const history=[];
    for(let i=1;i<=steps;i++){
      const before=weight,chunk=values.slice(Math.floor((i-1)/period)*period,i),mean=chunk.reduce((a,b)=>a+b,0)/chunk.length,updated=i%period===0,gradient=updated?before-mean:null;
      if(updated){weight=before-eta*gradient;updates++;}
      history.push({step:i,input:values[i-1],before,after:weight,updated,gradient,chunk:chunk.slice(),chunkMean:mean,delta:weight-before,currentLoss:(weight-values[i-1])**2/2});
    }
    return {period,weight,updates,history,last:history.at(-1)||null,pending:values.slice(steps-steps%period,steps),nextUpdate:steps===values.length?null:Math.ceil((steps+1)/period)*period};
  }
  function schedule({stream='switch',period=4,eta=.5,steps=0}={}){
    if(!streams[stream]||![1,4,8].includes(period)||![.5,1].includes(eta)||!Number.isInteger(steps)||steps<0||steps>8)throw new Error('Unknown scalar memory setting.');
    const values=streams[stream].slice();
    return {stream,period,eta,steps,values,current:steps?values[steps-1]:null,fast:level(values,1,eta,steps),slow:level(values,period,eta,steps)};
  }
  function momentumRun(values,beta,steps,eta){
    let memory=0,weight=0;const history=[];
    for(let i=0;i<steps;i++){const beforeMemory=memory,beforeWeight=weight,g=values[i];memory=beta*memory+(1-beta)*g;weight-=eta*memory;history.push({step:i+1,gradient:g,beforeMemory,memory,beforeWeight,weight,change:weight-beforeWeight});}
    return {memory,weight,history,last:history.at(-1)||null};
  }
  function momentum({pattern='blocks',beta=.5,steps=0,eta=.1}={}){
    if(!gradients[pattern]||![0,.5,.9].includes(beta)||!Number.isInteger(steps)||steps<0||steps>4||!Number.isFinite(eta)||eta<=0||eta>1)throw new Error('Unknown momentum setting.');
    const values=gradients[pattern].slice();return {pattern,beta,steps,eta,values,selected:momentumRun(values,beta,steps,eta),baseline:momentumRun(values,0,steps,eta)};
  }
  window.AtlasNestedLearningCore=Object.freeze({schedule,momentum});
})();

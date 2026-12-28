// Reuses source 015-blk33-0 level curve and source J scoring/bonus equations.
const spans=[1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
function config(level){if(!Number.isInteger(level)||level<1||level>100)throw Error('Invalid level');const grid=level<=2?2:level<=5?3:level<=11?4:5,span=level<=15?spans[level-1]:8+Math.floor((level-14)/2);return {grid,n:grid*grid,span:Math.min(span,14),reverse:level>=7&&level%2===1,ms:Math.max(140,560-level*32)};}
function round(level,rng=Math.random){const c=config(level),seq=[];let last=-1;for(let i=0;i<c.span;i++){let z;do{z=Math.floor(rng()*c.n)}while(z===last&&c.n>1);seq.push(z);last=z;}return {seq,gold:rng()<.4&&c.span>1?Math.floor(rng()*c.span):-1};}
function apply(state,index,rt){
 const c=config(state.level),q=c.reverse?state.seq.slice().reverse():state.seq,s={...state};const elapsed=Math.max(0,rt);let done=false,correct=index===q[s.pos];
 if(correct){const sourceIndex=c.reverse?c.span-1-s.pos:s.pos,bonus=sourceIndex===s.gold;const delta=Math.max(.1,Math.min(.7,.8-.3*elapsed))*(1+.08*Math.min(s.combo,10))*Math.max(.5,1-.03*s.level)+(bonus?1.5:0);s.time=Math.min(12,s.time+delta);s.combo++;s.maxCombo=Math.max(s.maxCombo,s.combo);s.ok++;s.score+=Math.round((10+Math.max(0,8-elapsed*4))*(1+Math.floor(s.combo/5)))+(bonus?50:0);s.pos++;if(s.pos>=c.span){s.time=Math.min(12,s.time+.8);s.score+=25*c.span;s.rounds++;done=true;if(s.rounds>=3){s.rounds=0;s.level=Math.min(100,s.level+1);}}}
 else{s.time=Math.max(0,s.time-Math.min(.9,.35+.04*s.level));s.combo=0;s.bad++;}
 return {state:s,correct,done,over:s.time<=0};
}
module.exports={config,round,apply};

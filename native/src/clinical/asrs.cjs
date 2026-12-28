// Source-derived ASRS v1.1 arithmetic. Internal QA only; clinical/licensing review pending.
function scoreAsrs(a){
 if(!Array.isArray(a)||a.length!==18||a.some(v=>!Number.isInteger(v)||v<0||v>4))throw Error('All 18 answers required');
 let partA=0,partB=0;
 for(let i=0;i<6;i++)if(a[i]>=(i<3?2:3))partA++;
 for(let i=6;i<18;i++)partB+=a[i];
 return {partA,partB,positive:partA>=4}
}
module.exports={scoreAsrs};

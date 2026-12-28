const d=require('../data/adhd_short_source.json');
function scoreShort(a,age){
 if(!Number.isFinite(age)||age<5||age>100||!Array.isArray(a)||a.length!==18||a.some(x=>x!==0&&x!==1))throw Error('Complete valid data required');
 let A=0,H=0;for(let i=0;i<a.length;i++)if(a[i]===1){if(d.symptoms[i].d==='A')A++;else if(d.symptoms[i].d==='H')H++;}
 const TH=age<17?6:5,tot=A+H,over=tot>=16,cur=Math.max(A,H)>=TH,tier=over?-1:cur&&tot>=9?2:cur?1:0;
 return {A,H,TH,tot,over,cur,tier,pos:tier>=1};
}
module.exports={scoreShort};

const assert=require('node:assert/strict'),ref=require('./source_score_reference.cjs'),{score}=require('../src/clinical/scoring.cjs'),{defs}=require('../src/data/verified_preview_scales.json');
for(const d of Object.values(defs)){
 let total=0;
 const n=d.items.length,max=d.opts.length**n;
 for(let i=0;i<max;i++){
  let x=i;const answers=Array.from({length:n},()=>{let q=x%d.opts.length;x=Math.floor(x/d.opts.length);return q;});
  const expected=ref(d,answers),got=score(d,answers,0);
  assert.equal(got.total,expected.s);assert.deepEqual(got.band,expected.b);
  if(d.id==='phq9') assert.equal(got.selfHarmFlag,answers[8]>0);
  total++;
 }
 assert.throws(()=>score(d,[],0));assert.throws(()=>score(d,Array(n).fill(4),0));assert.throws(()=>score(d,Array(n).fill(0),5));
 console.log(d.id,total,'all response combinations exact, invalid input rejected');
}

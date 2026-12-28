const assert=require('node:assert/strict'),reference=require('./adhd_short_reference.cjs'),{scoreShort}=require('../src/clinical/adhdShort.cjs');
for(let pattern=0;pattern<2**18;pattern++){const a=Array.from({length:18},(_,i)=>(pattern>>i)&1),e=Object.fromEntries(a.map((x,i)=>['x'+i,x]));for(const age of [16,25])assert.deepEqual(scoreShort(a,age),reference(e,age));}
console.log('ADHD Short: 524288 source-comparison answer/age combinations PASS; clinical validity not asserted.');

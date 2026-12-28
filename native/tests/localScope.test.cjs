const a=require('node:assert/strict'),{keyFor}=require('../src/privacy/localScope.cjs');
a.notEqual(keyFor('journal','user_A'),keyFor('journal','user_B'));
a.notEqual(keyFor('journal',null),keyFor('journal','user_A'));
a.notEqual(keyFor('journal','user_A'),keyFor('mood','user_A'));
a.throws(()=>keyFor('journal','../bad'));console.log('Private local health tools are partitioned by explicit account/guest scope.');

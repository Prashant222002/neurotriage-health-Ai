const assert=require('node:assert/strict');
const {canRequestAd,requestOptions,isOptionalBonus,OFFERS}=require('../src/monetization/adPolicy.cjs');
const yes={route:'general_learning_bonus',explicitConsent:true,adult:true,liveEnabled:true,now:100};
assert.equal(canRequestAd(yes),true);
assert.equal(isOptionalBonus('memory_bonus'),true);
for(const route of ['home','screen','result','catalog','support','sos','calm','journal','mood','memory','focus','tools','settings','onboard','gate','plans','report','ai','family','unknown']){assert.equal(canRequestAd({...yes,route}),false,route);assert.equal(isOptionalBonus(route),false);}
for(const bad of [{adult:false},{explicitConsent:false},{liveEnabled:false},{crisis:true},{childContext:true},{adFreeUntil:101}])assert.equal(canRequestAd({...yes,...bad}),false);
assert.deepEqual(requestOptions(),{requestNonPersonalizedAdsOnly:true});assert.ok(OFFERS.every(p=>p.kind==='one_time'));console.log('Rewarded ads opt-in, sensitive routes, optional extras, paid pass suppression and one-time offers passed.');

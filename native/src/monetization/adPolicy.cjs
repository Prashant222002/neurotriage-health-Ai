// Fail-closed monetization. Essential functions are never gated by ads or payments.
// Live ad SDK requires a separate configured consent/verification integration.
const OPTIONAL_ROUTES=new Set(['general_learning_bonus','memory_bonus','motion_bonus','relaxation_bonus']);
const GENERAL_ROUTES=new Set(['about','general_learning',...OPTIONAL_ROUTES]);
function canRequestAd({route,explicitConsent=false,adult=false,childContext=false,crisis=false,liveEnabled=false,adFreeUntil=0,now=Date.now()}={}){
 return liveEnabled===true&&explicitConsent===true&&adult===true&&childContext===false&&crisis===false&&Number(adFreeUntil)<=now&&GENERAL_ROUTES.has(route);
}
function isOptionalBonus(route){return OPTIONAL_ROUTES.has(route)}
function requestOptions(){return Object.freeze({requestNonPersonalizedAdsOnly:true});}
const OFFERS=Object.freeze([{id:'nt_bonus_session',label:'Extra session',suggestedINR:5,kind:'one_time'},{id:'nt_adfree_24h',label:'Ad-free for 24 hours',suggestedINR:11,kind:'one_time'},{id:'nt_adfree_7d',label:'Ad-free for seven days',suggestedINR:39,kind:'one_time'}]);
module.exports={canRequestAd,requestOptions,isOptionalBonus,OFFERS};

// Rewarded ads are user-initiated only, on the optional extras screen after
// natural breaks. No health result or ordinary functionality is ever gated.
const {canRequestAd,isOptionalBonus,requestOptions}=require('./adPolicy.cjs');
const GAP_MS=10*60*1000,MAX_PER_DAY=3,MIN_ACTIVE_MS=3*60*1000;
function dayKey(t){return new Date(t).toISOString().slice(0,10)}
function tidyHistory(values,now){return (Array.isArray(values)?values:[]).filter(x=>Number.isFinite(x)&&x<=now&&x>=now-86400000).sort((a,b)=>a-b)}
function offerEligibility(context,history=[]){
 const now=context.now??Date.now(),recent=tidyHistory(history,now);
 if(!isOptionalBonus(context.route)||!canRequestAd({...context,now})||context.naturalBreak!==true||context.activeMs<MIN_ACTIVE_MS||!Number.isFinite(context.activeMs))return false;
 if(recent.filter(t=>dayKey(t)===dayKey(now)).length>=MAX_PER_DAY)return false;
 return !recent.length||now-recent[recent.length-1]>=GAP_MS;
}
function createRewardFlow({provider,store,clock=Date.now,onReward=()=>{}}){
 let active=false;
 return {async watch(context){
  if(active||context.userPressedWatch!==true)return {status:'skipped'};
  active=true;
  try{
   const now=clock(),history=await store.getHistory();
   if(!offerEligibility({...context,now},history))return {status:'unavailable'};
   const permitted=await provider.consentAllowsAds();if(!permitted)return {status:'unavailable'};
   // Capture an impression attempt before showing; no ad requested twice when users double tap.
   await store.setHistory([...tidyHistory(history,now),now]);
   const result=await provider.showRewarded(requestOptions());
   if(result?.earned!==true)return {status:'skipped'};
   // This reward is an optional local game bonus, not a clinical/treatment unlock.
   await onReward();return {status:'rewarded'};
  }catch{return {status:'unavailable'}}finally{active=false}
 }};
}
module.exports={GAP_MS,MAX_PER_DAY,MIN_ACTIVE_MS,offerEligibility,createRewardFlow};

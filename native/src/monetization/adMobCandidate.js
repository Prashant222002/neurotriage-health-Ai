// Staging only. Never import or initialize this module for clinical screens.
// Test ad IDs exclusively; production requires owner AdMob setup and consent disclosures.
import mobileAds,{AdsConsent,RewardedAd,RewardedAdEventType,AdEventType,TestIds,MaxAdContentRating} from 'react-native-google-mobile-ads';
export function createAdMobCandidate({enableTestAds=false}={}){
 let ready=false;
 return {
 async consentAllowsAds(){
  if(!enableTestAds)return false;
  const consent=await AdsConsent.gatherConsent();
  if(consent.canRequestAds!==true)return false;
  if(!ready){await mobileAds().setRequestConfiguration({maxAdContentRating:MaxAdContentRating.G});await mobileAds().initialize();ready=true;}
  return true;
 },
 async showRewarded(options){
  if(!enableTestAds||!ready)return {earned:false};
  // No profile, score, user id, medical wording, targeting or custom data.
  const ad=RewardedAd.createForAdRequest(TestIds.REWARDED,{requestNonPersonalizedAdsOnly:true});
  return new Promise(resolve=>{
   let earned=false,done=false,shown=false,unsub=[];
   const stop=value=>{if(done)return;done=true;clearTimeout(timer);unsub.forEach(f=>f());resolve(value)};
   const timer=setTimeout(()=>stop({earned:false}),30000);
   unsub.push(ad.addAdEventListener(RewardedAdEventType.LOADED,()=>{if(done||shown)return;shown=true;clearTimeout(timer);Promise.resolve(ad.show()).catch(()=>stop({earned:false}))}));
   unsub.push(ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD,()=>{earned=true}));
   unsub.push(ad.addAdEventListener(AdEventType.CLOSED,()=>stop({earned})));
   unsub.push(ad.addAdEventListener(AdEventType.ERROR,()=>stop({earned:false})));
   ad.load();
  });
 }
 };
}

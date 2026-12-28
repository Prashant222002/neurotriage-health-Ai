// Resolve using an immutable build-time channel, never a user's runtime guess.
// Direct APK Razorpay SDK must not be imported/bundled into Play-store builds.
const PROVIDER=Object.freeze({play:'google_play',direct:'razorpay',web:'razorpay',galaxy:'samsung_iap',ios:'apple_iap'});
function chooseBilling({channel,storeApproval=false,configured=false}={}){
 if(configured!==true||!Object.hasOwn(PROVIDER,channel))return 'disabled';
 if(channel==='play'||channel==='galaxy'||channel==='ios')return PROVIDER[channel];
 if(channel==='direct'||channel==='web')return 'razorpay';
 return 'disabled';
}
module.exports={chooseBilling};

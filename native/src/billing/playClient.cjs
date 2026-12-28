// Native Play Billing adapter. Preview never initializes it. Only authenticated,
// backend-configured release builds can enable it; no local premium grant.
const SKUS=['nt_pro_monthly','nt_pro_yearly','nt_max_monthly','nt_max_yearly'];
function createPlayClient({iap,api,enabled=false,onEntitlement=()=>{},onError=()=>{}}){
 let listener,errorListener,ready=false,account=null;
 const ensure=()=>{if(!enabled||!ready)throw Error('Play billing is not configured for this build')};
 async function process(p){
  if(!p||p.platform&&p.platform!=='android'||p.storeId&&p.storeId!=='play'||p.purchaseState!=='purchased'||!p.purchaseToken||!SKUS.includes(p.productId))return null;
  const verified=await api.verify({purchaseToken:p.purchaseToken});
  if(!verified||verified.verified!==true)throw Error('Server verification failed');
  // Android Google server already acknowledges purchase. Only update after server confirms.
  onEntitlement({tier:verified.tier,expiry:verified.exp});
  return verified;
 }
 return{
  async connect(){if(!enabled)throw Error('Play billing disabled');account=await api.account();if(!/^[0-9a-f]{64}$/.test(account?.obfuscatedAccountId||''))throw Error('Account binding unavailable');
   ready=await iap.initConnection();if(!ready)throw Error('Play Store connection unavailable');
   listener=iap.purchaseUpdatedListener(p=>process(p).catch(onError));errorListener=iap.purchaseErrorListener(onError);
  },
  async products(){ensure();const offers=await iap.fetchProducts({skus:SKUS,type:'subs'});return (offers||[]).filter(p=>SKUS.includes(p.id)&&p.platform==='android'&&p.type==='subs')},
  async buy(product,offer){ensure();if(!SKUS.includes(product?.id)||!offer?.offerTokenAndroid||!product.subscriptionOffers?.some(x=>x.offerTokenAndroid===offer.offerTokenAndroid))throw Error('Select a valid Play Store offer');
   return iap.requestPurchase({type:'subs',request:{google:{skus:[product.id],subscriptionOffers:[{sku:product.id,offerToken:offer.offerTokenAndroid}],obfuscatedAccountId:account.obfuscatedAccountId}}});
  },
  async restore(){ensure();const purchases=await iap.getAvailablePurchases();const results=[];for(const p of purchases){const r=await process(p);if(r)results.push(r)}return results;},
  async close(){listener?.remove();errorListener?.remove();if(ready)await iap.endConnection();ready=false;account=null},
 };
}
module.exports={createPlayClient,SKUS};

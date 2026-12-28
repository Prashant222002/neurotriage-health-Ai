const {OFFERS}=require('../monetization/adPolicy.cjs');
const SKUS=OFFERS.map(x=>x.id);
function createPassClient({iap,api,enabled=false,onEntitlement=()=>{},onError=()=>{}}){
 let connected=false,account=null,listener,errorListener;
 function ensure(){if(!enabled||!connected)throw Error('Pass billing not enabled')}
 async function handle(p){if(p?.purchaseState!=='purchased'||!p.purchaseToken||!SKUS.includes(p.productId)||p.platform&&p.platform!=='android')return null;
  const result=await api.verify({sku:p.productId,token:p.purchaseToken});if(result?.verified!==true)throw Error('Pass could not be verified');onEntitlement(result);return result;
 }
 return {
 async connect(){if(!enabled)throw Error('Pass billing disabled');account=await api.account();if(!/^[a-f0-9]{64}$/.test(account?.obfuscatedAccountId||''))throw Error('Sign in before purchase');connected=await iap.initConnection();if(!connected)throw Error('Play Store not available');listener=iap.purchaseUpdatedListener(p=>handle(p).catch(onError));errorListener=iap.purchaseErrorListener(onError)},
 async products(){ensure();return (await iap.fetchProducts({skus:SKUS,type:'in-app'})||[]).filter(p=>p.platform==='android'&&p.type==='in-app'&&SKUS.includes(p.id)&&typeof p.displayPrice==='string')},
 async buy(p){ensure();if(!SKUS.includes(p?.id)||p.type!=='in-app')throw Error('Invalid pass');return iap.requestPurchase({type:'in-app',request:{google:{skus:[p.id],obfuscatedAccountId:account.obfuscatedAccountId}}})},
 async restorePending(){ensure();const out=[];for(const p of await iap.getAvailablePurchases()){const x=await handle(p);if(x)out.push(x)}return out},
 async close(){listener?.remove();errorListener?.remove();if(connected)await iap.endConnection();connected=false;account=null}
 };
}
module.exports={createPassClient,SKUS};

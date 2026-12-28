const assert=require('node:assert/strict'),{createPlayClient}=require('../src/billing/playClient.cjs');
(async()=>{let flow,listener,grants=0,verified=0;
 const product={id:'nt_pro_monthly',platform:'android',type:'subs',displayPrice:'₹99',subscriptionOffers:[{offerTokenAndroid:'source-offer',displayPrice:'₹99'}]};
 const purchase={platform:'android',storeId:'play',purchaseState:'purchased',productId:'nt_pro_monthly',purchaseToken:'test-token'};
 const iap={initConnection:async()=>true,endConnection:async()=>{},purchaseUpdatedListener:f=>{listener=f;return{remove(){}}},purchaseErrorListener:()=>({remove(){}}),fetchProducts:async()=>[product],requestPurchase:async p=>flow=p,getAvailablePurchases:async()=>[purchase,{...purchase,purchaseState:'pending'}]};
 const api={account:async()=>({obfuscatedAccountId:'a'.repeat(64)}),verify:async()=>{verified++;return {verified:true,tier:1,exp:1234}}};
 await assert.rejects(createPlayClient({iap,api}).connect());
 let bridge=createPlayClient({iap,api,enabled:true,onEntitlement:()=>grants++});await bridge.connect();assert.equal((await bridge.products()).length,1);await bridge.buy(product,product.subscriptionOffers[0]);assert.equal(flow.request.google.obfuscatedAccountId,'a'.repeat(64));assert.equal(flow.request.google.subscriptionOffers[0].offerToken,'source-offer');assert.equal(grants,0);assert.equal((await bridge.restore()).length,1);assert.equal(grants,1);assert.equal(verified,1);await assert.rejects(bridge.buy(product,{offerTokenAndroid:'fake'}));await bridge.close();console.log('PASS native billing launch/offer binding, pending exclusion, restore and server-only entitlement; mocked.');
})().catch(e=>{console.error(e);process.exit(1)});

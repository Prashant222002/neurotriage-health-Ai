const {chooseBilling}=require('./distribution.cjs');
const {OFFERS}=require('../monetization/adPolicy.cjs');
function createRazorpayPassClient({channel,configured=false,api,checkout}){
 const enabled=chooseBilling({channel,configured})==='razorpay'; 
 return {async buy(sku){
  if(!enabled)throw Error('Payment unavailable in this distribution');
  if(!OFFERS.some(x=>x.id===sku))throw Error('Unknown pass');
  const order=await api.create({sku});
  if(order.sku!==sku||typeof order.orderId!=='string'||!Number.isInteger(order.amount)||order.amount<=0||order.currency!=='INR'||!/^rzp_(live|test)_/.test(order.keyId))throw Error('Invalid payment order');
  const result=await checkout.open({key:order.keyId,order_id:order.orderId,amount:order.amount,currency:order.currency,name:'NeuroTriage',description:'Optional access pass',theme:{color:'#168A8B'}});
  if(result.razorpay_order_id!==order.orderId)throw Error('Order mismatch');
  const verified=await api.verify({orderId:order.orderId,paymentId:result.razorpay_payment_id,signature:result.razorpay_signature});
  if(verified.verified!==true)throw Error('Payment pending verification');return verified;
 }};
}
module.exports={createRazorpayPassClient};

import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
// This is an optional offer, not an interstitial or modal. The session result is
// shown first and the usual continue/restart action is always independent.
export default function RewardOffer({c,eligible=false,preview=false,onWatch,onPass,onDismiss}){
 const [busy,setBusy]=useState(false),[dismissed,setDismissed]=useState(false),[status,setStatus]=useState('');
 if(dismissed||(!eligible&&!preview))return null;
 const dismiss=()=>{setDismissed(true);onDismiss?.()};
 const watch=async()=>{if(busy||!eligible||!onWatch)return;setBusy(true);try{const result=await onWatch();setStatus(result?.status==='rewarded'?'Bonus unlocked.':result?.status==='skipped'?'No bonus added. Your regular features are unchanged.':'No video available right now. You can continue normally.')}catch{setStatus('Video unavailable. Continue normally.')}finally{setBusy(false)}};
 return <View accessibilityLabel="Optional reward" style={{marginTop:18,padding:17,borderRadius:22,borderWidth:1,borderColor:c.border,backgroundColor:c.surface}}>
 <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontSize:11,fontWeight:'800',letterSpacing:1.6,color:c.gold}}>OPTIONAL BONUS</Text><Pressable onPress={dismiss} accessibilityLabel="Dismiss reward"><Text style={{fontSize:20,color:c.sub,paddingHorizontal:6}}>×</Text></Pressable></View>
 <Text style={{fontSize:21,fontWeight:'800',color:c.text,marginTop:7}}>A little extra, if you want.</Text><Text style={{fontSize:14,lineHeight:21,color:c.sub,marginVertical:9}}>Watch one rewarded video to unlock an extra practice challenge. Your regular training remains free.</Text>
 <Pressable disabled={!eligible||busy} onPress={watch} style={{padding:13,borderRadius:13,backgroundColor:eligible?c.accent:c.surface2,opacity:busy?.6:1}}><Text style={{fontWeight:'800',color:eligible?'#09202b':c.sub,textAlign:'center'}}>{busy?'Loading video…':preview&&!eligible?'Rewarded video · preview only':'Watch 1 video'}</Text></Pressable>
 {onPass&&<Pressable disabled={busy} onPress={onPass} style={{padding:10}}><Text style={{color:c.gold,textAlign:'center',fontWeight:'700'}}>View optional ad-free passes</Text></Pressable>}
 <Pressable onPress={dismiss} style={{padding:10}}><Text style={{color:c.sub,textAlign:'center'}}>Not now · continue free</Text></Pressable>
 {!!status&&<Text style={{color:c.sub,lineHeight:20}}>{status}</Text>}
 </View>
}

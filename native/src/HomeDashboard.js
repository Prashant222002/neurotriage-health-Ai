import React,{useRef} from 'react';
import {View,Text,Pressable,StyleSheet,Image} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {BlurView,BlurTargetView} from 'expo-blur';
const Section=({c,children})=><Text style={[st.section,{color:c.sub}]}>{children}</Text>;
function glassColors(dark,tone){return dark?[tone+'40','#2536589a','#101a30bd']:['#ffffffd9',tone+'22','#ffffffa8']}
function GlassRow({c,dark,tone,target,label,desc,mark,onPress}){
 return <Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>[st.glassRow,{borderColor:dark?tone+'65':tone+'55',shadowColor:tone,opacity:pressed?.82:1}]}>
 <View pointerEvents="none" style={st.clip}><BlurView blurTarget={target} blurMethod="dimezisBlurViewSdk31Plus" intensity={30} tint={dark?'dark':'light'} style={[StyleSheet.absoluteFill,{borderRadius:26}]}/>
 <LinearGradient colors={glassColors(dark,tone)} start={{x:0,y:0}} end={{x:1,y:1}} style={[StyleSheet.absoluteFill,{borderRadius:25}]}/><View style={[st.sheen,{backgroundColor:dark?'#ffffff55':'#ffffffef'}]}/><View style={[st.edge,{backgroundColor:tone+'90'}]}/></View>
 <LinearGradient colors={dark?[tone+'45',tone+'1f']:['#ffffff',tone+'30']} style={[st.icon,{borderColor:tone+'60'}]}><Text style={{color:tone,fontWeight:'800',fontSize:22}}>{mark}</Text></LinearGradient>
 <View style={{flex:1}}><Text style={[st.title,{color:c.text}]}>{label}</Text><Text style={[st.desc,{color:c.sub}]}>{desc}</Text></View><Text style={{fontSize:24,color:tone,fontWeight:'600'}}>›</Text></Pressable>;
}
export default function HomeDashboard({c,lang,profile,prefs,go,brand,previewMsg,S}){
 const blurTarget=useRef(null),dark=prefs.dark,hi=lang==='hi',t=(en,hn)=>hi?hn:en;
 const name=profile.name.trim().split(/\s+/)[0],a=dark?'#50e5cd':'#0b7f87',violet=dark?'#b0a0ff':'#6457bb',blue=dark?'#8fb8ff':'#3f68a7',gold=dark?'#f6cc78':'#9b680c',rose=dark?'#f4b2b5':'#9f4e60';
 return <View style={{width:'100%',position:'relative'}}>
 <BlurTargetView ref={blurTarget} pointerEvents="none" style={{position:'absolute',left:-17,right:-17,top:-20,bottom:-28,overflow:'hidden'}}>
 <Image source={dark?require('../assets/glass-background-dark.png'):require('../assets/glass-background-light.png')} resizeMode="stretch" style={StyleSheet.absoluteFill}/>
 </BlurTargetView>
 <View style={st.top}>{brand()}<Pressable onPress={()=>go('settings')} accessibilityRole="button" accessibilityLabel="Settings" style={[st.settings,{borderColor:dark?'#94b5ed55':'#ffffff',backgroundColor:dark?'#ffffff18':'#ffffff88'}]}><Text style={{fontSize:20,color:c.text}}>⚙</Text></Pressable></View>
 <Text style={[st.kicker,{color:a}]}>{t('YOUR SPACE, YOUR PACE','APNI SPACE, APNI PACE')}</Text>
 <Text style={[st.greeting,{color:c.text}]}>{name?'Hello, '+name+'!':t('Welcome back.','Phir se welcome.')}</Text>
 <Text style={[st.sub,{color:c.sub}]}>{t('You don’t have to do everything today.','Aaj sab kuch karna zaroori nahi hai.')}</Text>
 <View style={[st.heroFrame,{borderColor:dark?'#79eadb89':'#65b7b577',shadowColor:a}]}>
 <View style={st.clip} pointerEvents="none"><BlurView blurTarget={blurTarget} blurMethod="dimezisBlurViewSdk31Plus" intensity={40} tint={dark?'dark':'light'} style={[StyleSheet.absoluteFill,{borderRadius:26}]}/>
 <LinearGradient colors={dark?['#21586dbf','#23445dc9','#282653cc']:['#f8fffdf2','#c3eee9f5','#deddf9e8']} start={{x:0,y:0}} end={{x:1,y:1}} style={[StyleSheet.absoluteFill,{borderRadius:28}]}/>
 <LinearGradient colors={['#ffffff42','#ffffff00','#ffffff00']} start={{x:0,y:0}} end={{x:1,y:.8}} style={{position:'absolute',top:0,left:0,right:0,height:85,borderRadius:28}}/><View style={[st.sheen,{backgroundColor:dark?'#ffffff75':'#ffffff'}]}/>
 </View>
 <View pointerEvents="none" style={[st.orbit,{borderColor:dark?'#b0fff15b':'#58b4a960',right:1,top:13,width:135,height:135,borderRadius:68}]}/><View pointerEvents="none" style={[st.orbit,{borderColor:dark?'#b0fff175':'#58b4a975',right:20,top:32,width:96,height:96,borderRadius:48}]}/>
 <LinearGradient colors={dark?['#8effe9','#5da6fa','#8074f6']:['#9de3d9','#75b2cf','#a29ce7']} style={{position:'absolute',right:44,top:55,width:48,height:48,borderRadius:24,opacity:.86}}/>
 <View style={{maxWidth:'78%'}}><View style={[st.badge,{borderColor:a+'65',backgroundColor:a+'20'}]}><Text style={{color:a,letterSpacing:1.1,fontSize:10,fontWeight:'800'}}>●  {t('A MOMENT FOR YOU','THODA WAQT KHUD KE LIYE')}</Text></View><Text style={[st.heroTitle,{color:c.text}]}>{t('How are you feeling today?','Aaj kaisa lag raha hai?')}</Text><Text style={[st.desc,{color:c.sub}]}>{t('Just a 30-second private check-in.','Bas 30 second ka private check-in.')}</Text></View>
 <Pressable onPress={()=>go('mood')} accessibilityRole="button" style={[st.cta,{shadowColor:a}]}><LinearGradient colors={dark?['#57e7d3','#56aaf0','#8a81ed']:['#0f8a7e','#1686b4','#6657bf']} start={{x:0,y:0}} end={{x:1,y:1}} style={st.ctaFill}><Text style={{color:dark?'#082534':'#fff',fontWeight:'900',fontSize:15}}>Check in  ›</Text></LinearGradient></Pressable>
 </View>
 <Section c={c}>{t('WHAT WOULD HELP TODAY?','AAJ KYA HELP KAREGA?')}</Section>
 <GlassRow c={c} dark={dark} target={blurTarget} tone={violet} label="Amisha" desc="AI companion · preview" mark="A" onPress={previewMsg}/>
 <GlassRow c={c} dark={dark} target={blurTarget} tone={a} label="MindCheck Hub" desc="Screening · not a diagnosis" mark="◉" onPress={()=>go('catalog')}/>
 <Section c={c}>{t('EXPLORE AT YOUR PACE','APNI PACE PAR EXPLORE KARO')}</Section>
 <GlassRow c={c} dark={dark} target={blurTarget} tone={gold} label="Daily tools" desc="Focus, calm, memory & more" mark="◈" onPress={()=>go('tools')}/>
 <Section c={c}>{t('HERE WHEN YOU NEED IT','JAB ZAROORAT HO')}</Section>
 <GlassRow c={c} dark={dark} target={blurTarget} tone={rose} label="Life Support" desc="Urgent help and resources" mark="♡" onPress={()=>go('support')}/>
 <Pressable onPress={()=>go('plans')} accessibilityRole="button" style={[st.footerCard,{borderColor:dark?'#e9b85455':'#e9b85488'}]}><LinearGradient colors={dark?['#e9b85424','#ffffff05']:['#fff8e6','#ffffff7a']} style={[StyleSheet.absoluteFill,{borderRadius:18}]}/><View style={{flex:1}}><Text style={{color:c.text,fontSize:15,fontWeight:'800'}}>NeuroTriage Free</Text><Text style={[st.desc,{color:c.sub}]}>Optional extras & ad-free passes</Text></View><Text style={{color:gold,fontWeight:'800'}}>Explore ›</Text></Pressable>
 <Text style={[st.desc,{color:c.sub,marginTop:14}]}>Internal native preview · not a medical diagnosis. Original website remains unchanged.</Text>
 </View>
}
const st=StyleSheet.create({top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:18},settings:{width:46,height:46,borderRadius:16,borderWidth:1,alignItems:'center',justifyContent:'center'},kicker:{fontSize:10,fontWeight:'900',letterSpacing:1.7,marginBottom:6},greeting:{fontSize:32,fontWeight:'800',lineHeight:38,letterSpacing:-.7},sub:{fontSize:15,lineHeight:21,marginTop:5,marginBottom:16},heroFrame:{position:'relative',borderWidth:1.2,borderRadius:28,padding:20,paddingBottom:24,minHeight:238,marginBottom:10,elevation:4,shadowOpacity:.24,shadowOffset:{width:0,height:8},shadowRadius:18},clip:{...StyleSheet.absoluteFillObject,borderRadius:26,overflow:'hidden'},sheen:{position:'absolute',left:11,right:11,top:0,height:1.5,borderRadius:4},edge:{position:'absolute',top:15,bottom:15,left:0,width:2.5,borderRadius:5},orbit:{position:'absolute',borderWidth:1},badge:{alignSelf:'flex-start',borderWidth:1,paddingHorizontal:9,paddingVertical:6,borderRadius:20,marginBottom:7},heroTitle:{fontSize:26,lineHeight:32,fontWeight:'800',letterSpacing:-.45,marginVertical:6},desc:{fontSize:13,lineHeight:19},cta:{alignSelf:'flex-start',marginTop:15,borderRadius:15,elevation:3,shadowOpacity:.24,shadowOffset:{width:0,height:5},shadowRadius:10},ctaFill:{minHeight:45,borderRadius:15,paddingHorizontal:17,paddingVertical:13},section:{fontSize:11,fontWeight:'800',letterSpacing:1.3,marginBottom:8,marginTop:17},glassRow:{position:'relative',flexDirection:'row',alignItems:'center',gap:13,padding:15,borderRadius:25,borderWidth:1.1,marginBottom:10,minHeight:85,width:'100%',elevation:3,shadowOpacity:.15,shadowOffset:{width:0,height:4},shadowRadius:12},title:{fontSize:17,fontWeight:'800',lineHeight:22,marginBottom:4},icon:{width:51,height:51,borderRadius:17,borderWidth:1,alignItems:'center',justifyContent:'center'},footerCard:{position:'relative',overflow:'hidden',flexDirection:'row',alignItems:'center',padding:15,borderWidth:1,borderRadius:18,marginTop:10,minHeight:68,width:'100%'}});

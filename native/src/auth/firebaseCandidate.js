// Staged, deliberately not wired into production login or network traffic.
// Android OAuth registration and server verification must be configured and verified first.
import {initializeApp,getApps,getApp} from 'firebase/app';
import {initializeAuth,getAuth,getReactNativePersistence,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut,GoogleAuthProvider,signInWithCredential} from 'firebase/auth';
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';
import config from './firebaseConfig.json';
import {makeSecurePersistence} from './securePersistence.cjs';
let auth;
export function initAuthCandidate({approvedStaging=false}={}){
 if(!approvedStaging)throw Error('Account service is not enabled in this internal preview');
 if(auth)return auth;
 const app=getApps().find(a=>a.name==='neurotriageNativeStaging')||initializeApp(config,'neurotriageNativeStaging');
 const persistence=makeSecurePersistence({secure:SecureStore,hash:key=>Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,key),random:async()=>Crypto.randomUUID()});
 try{auth=initializeAuth(app,{persistence:getReactNativePersistence(persistence)})}catch(e){if(e.code!=='auth/already-initialized')throw e;auth=getAuth(app)}
 return auth;
}
export const authOperations={
 observe:(auth,cb)=>onAuthStateChanged(auth,cb),
 emailSignIn:(auth,email,password)=>signInWithEmailAndPassword(auth,email.trim(),password),
 emailSignUp:(auth,email,password)=>createUserWithEmailAndPassword(auth,email.trim(),password),
 resetPassword:(auth,email)=>sendPasswordResetEmail(auth,email.trim()),
 google:(auth,idToken)=>signInWithCredential(auth,GoogleAuthProvider.credential(idToken)),
 logout:auth=>signOut(auth)
};

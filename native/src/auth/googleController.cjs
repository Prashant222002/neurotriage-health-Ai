// Native Google ID token -> Firebase credential. No additional Google scopes.
// Never pass ID tokens or account data to ads or diagnostic flows.
function createGoogleController({google,ops,auth,webClientId,enabled=false}){
 let busy=false,configured=false;
 const ready=()=>enabled===true&&/^[0-9]+-[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(webClientId||'')&&auth;
 return {ready,
  async signIn(){
   if(!ready())throw Error('Google login is not configured in this preview');
   if(busy)return {status:'busy'};busy=true;
   try{
    if(!configured){google.configure({webClientId,offlineAccess:false,forceCodeForRefreshToken:false});configured=true}
    await google.hasPlayServices({showPlayServicesUpdateDialog:true});
    const response=await google.signIn();
    if(response?.type==='cancelled')return {status:'cancelled'};
    if(response?.type!=='success'||typeof response.data?.idToken!=='string'||!response.data.idToken)throw Error('Google ID token unavailable');
    const credential=await ops.google(auth,response.data.idToken);
    if(!credential?.user?.uid)throw Error('Firebase sign-in could not be verified');
    return {status:'authenticated',user:credential.user};
   }finally{busy=false}
  },
  async logout(){if(!ready())return;await ops.logout(auth);try{await google.signOut()}catch{}}
 };
}
module.exports={createGoogleController};

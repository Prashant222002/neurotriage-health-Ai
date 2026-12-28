// Explicitly disabled until Firebase Android application, signing certificate
// SHA and Web OAuth client are registered under the owner's project.
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {initAuthCandidate,authOperations} from './firebaseCandidate';
import {createGoogleController} from './googleController.cjs';
const approvedStaging=true; // owner approved the isolated Android preview registration
const webClientId='307869725639-nput1j9bgf9fls42umhcepgifg3th5r6.apps.googleusercontent.com';
export function createNativeAuth(){
 let auth=null;try{auth=approvedStaging?initAuthCandidate({approvedStaging}):null}catch{/* fail closed: guest remains accessible */}
 const enabled=Boolean(auth&&approvedStaging);
 const google=createGoogleController({google:GoogleSignin,ops:authOperations,auth,webClientId,enabled});
 return {enabled,google,auth,ops:authOperations};
}

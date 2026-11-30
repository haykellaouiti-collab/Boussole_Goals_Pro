// Configure Firebase in firebase-config.js before using Google sign-in.
import { auth } from './firebase-config.js';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
const login=document.getElementById('dodo-google-login'), logout=document.getElementById('dodo-logout'), status=document.getElementById('dodo-auth-status');
if(auth){ const provider=new GoogleAuthProvider(); provider.setCustomParameters({prompt:'select_account'});
 login?.addEventListener('click',async()=>{status.textContent='Opening Google sign-in…';try{await signInWithPopup(auth,provider)}catch(e){status.textContent='Sign-in error: '+(e.code||e.message)}});
 logout?.addEventListener('click',async()=>{try{await signOut(auth)}catch(e){status.textContent='Sign-out error'}});
 onAuthStateChanged(auth,user=>{if(user){status.textContent='Signed in as '+(user.displayName||user.email||'Google user')+' — account session active.';login.style.display='none';logout.style.display='inline-block';}else{status.textContent='You are not signed in.';login.style.display='inline-block';logout.style.display='none';}});
}else{login?.addEventListener('click',()=>status.textContent='Firebase setup incomplete. See FIREBASE-SETUP.md.');}

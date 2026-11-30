// Replace placeholders with your Firebase Web App config. This config is not a secret.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
const firebaseConfig={apiKey:'REPLACE_ME',authDomain:'REPLACE_ME.firebaseapp.com',projectId:'REPLACE_ME',appId:'REPLACE_ME'};
export const auth=(firebaseConfig.apiKey==='REPLACE_ME')?null:getAuth(initializeApp(firebaseConfig));

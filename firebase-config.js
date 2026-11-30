// Replace placeholders with your Firebase Web App config. This config is not a secret.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyBL80lXKnHJSchpUStHXSLkf1kbSmvBULQ",
  authDomain: "boussole-goals-pro.firebaseapp.com",
  projectId: "boussole-goals-pro",
  storageBucket: "boussole-goals-pro.firebasestorage.app",
  messagingSenderId: "984412020681",
  appId: "1:984412020681:web:a0b9c81625ff7cb5229218"
};

export const auth = (firebaseConfig.apiKey === 'REPLACE_ME') ? null : getAuth(initializeApp(firebaseConfig));

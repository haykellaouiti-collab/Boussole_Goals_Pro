# Firebase / Google sign-in setup

1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web App and copy its config into `firebase-config.js` (replace the placeholders).
3. Authentication > Sign-in method: enable Google.
4. Authentication > Settings > Authorized domains: add your Vercel domain and custom domain.
5. Deploy these files to Vercel. Google sign-in uses popup flow; test on desktop/mobile.
6. For data persistence, configure Firestore and restrictive security rules. Do not treat client-side user state as proof of Premium entitlement.
7. Before production, implement backend checkout sessions and a verified Dodo webhook; keep API keys in Vercel environment variables only.

The integration included here is sign-in scaffolding, not completed payments, database sync, or subscription entitlement enforcement.

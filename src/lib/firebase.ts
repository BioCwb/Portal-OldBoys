import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA5rtmfL48ZaDwmMeKSiI78mNytBFMBDF4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "sonorous-thunder-16ppv.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "sonorous-thunder-16ppv",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "sonorous-thunder-16ppv.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "577622183384",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:577622183384:web:c39e4ec08be0baf7d9b6ad"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Use the specific firestoreDatabaseId provisioned by AI Studio
const DATABASE_ID = "ai-studio-oldboysfcportal-1af5c4dc-10b7-44a2-91af-c5997d328a95";
const db = getFirestore(app, DATABASE_ID);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, db, auth, googleProvider };

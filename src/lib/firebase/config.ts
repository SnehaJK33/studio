
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyBQ31-rVzeq1jwm59IzYEOQ89pTrq-3AJE",
  authDomain: "studio-673491689-1fe36.firebaseapp.com",
  projectId: "studio-673491689-1fe36",
  storageBucket: "studio-673491689-1fe36.appspot.com",
  messagingSenderId: "656509971274",
  appId: "1:656509971274:web:14f433b87d0aeae2a62fb3"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

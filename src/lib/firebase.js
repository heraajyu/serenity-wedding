// src/lib/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCgSKCGEcXwK_wH1ZypPdoTtSaxtn7_XEo",
  authDomain: "wedding-invite-3d9d6.firebaseapp.com",
  projectId: "wedding-invite-3d9d6",
  storageBucket: "wedding-invite-3d9d6.appspot.com",
  messagingSenderId: "708489705839",
  appId: "1:708489705839:web:3aa9ef215c3ec674bb109a",
  measurementId: "G-FXZCSXW6CP",
};

// Pastikan tidak re-initialize kalau sudah ada
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Firestore instance (database)
const db = getFirestore(app);

// ✅ Export dua-duanya
export { app, db };

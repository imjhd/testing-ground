// Shared Firebase setup for every Testing Ground page.
// This config is public by design: security comes from Firestore rules.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCdwfgj0VtOnYIOQtZgL7m9WXJKYlpBPM0",
  authDomain: "testing-ground-imjhd.firebaseapp.com",
  projectId: "testing-ground-imjhd",
  storageBucket: "testing-ground-imjhd.firebasestorage.app",
  messagingSenderId: "158533126446",
  appId: "1:158533126446:web:a12299d132ea58ea0bd2bf"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// The only account that can write and see private sheets (rules enforce this too).
export const OWNER_EMAIL = "imam2715@gmail.com";

// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Replace these values with your actual Firebase project config from Firebase Console
const firebaseConfig = {
  apiKey: "YAHAN_APNI_API_KEY",
  authDomain: "saylani-portal.firebaseapp.com",
  projectId: "saylani-portal",
  storageBucket: "saylani-portal.appspot.com",
  messagingSenderId: "YAHAN_MESSAGING_SENDER_ID",
  appId: "YAHAN_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

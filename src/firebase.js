// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC7Kx8c2y9r8kzMnT4czYbfA0gNvwpHkHo",
  authDomain: "smartexpenses-51158.firebaseapp.com",
  projectId: "smartexpenses-51158",
  storageBucket: "smartexpenses-51158.firebasestorage.app",
  messagingSenderId: "719557568133",
  appId: "1:719557568133:web:a194ea21ed63a2bb572bec",
  measurementId: "G-Q8ZHGLP15C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

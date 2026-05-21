// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQ1Wm-RRwdAPl_3sbWmmm5DJQtx2EQVSU",
  authDomain: "workspace-cf390.firebaseapp.com",
  projectId: "workspace-cf390",
  storageBucket: "workspace-cf390.firebasestorage.app",
  messagingSenderId: "693865176770",
  appId: "1:693865176770:web:a738182d3f30d48887e55b",
  measurementId: "G-1J2Z1883NC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

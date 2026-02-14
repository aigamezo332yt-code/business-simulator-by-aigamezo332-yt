import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuration provided by user
const firebaseConfig = {
  apiKey: "AIzaSyCa2Vw3MD14FGfSgtDL4Whhcq5sQ6FQUy4",
  authDomain: "mini-business-simulator.firebaseapp.com",
  projectId: "mini-business-simulator",
  storageBucket: "mini-business-simulator.firebasestorage.app",
  messagingSenderId: "50746638279",
  appId: "1:50746638279:web:6e403f2db02927ad1ce3e2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

// flag to confirm config is active
export const isConfigured = true;
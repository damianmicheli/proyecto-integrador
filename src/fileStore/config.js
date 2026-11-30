import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpLqdKAEUliKHz6RYtsaT_tMxiiQQcGAI",
  authDomain: "curso-react-202612.firebaseapp.com",
  projectId: "curso-react-202612",
  storageBucket: "curso-react-202612.firebasestorage.app",
  messagingSenderId: "579667492240",
  appId: "1:579667492240:web:7df8796c0b630f28ec0715"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyCZx1Rq9O7j5-MAZIjBSbuOwFgyXyCWvN0",
  authDomain: "streetseekr-51792.firebaseapp.com",
  projectId: "streetseekr-51792",
  storageBucket: "streetseekr-51792.appspot.com",
  messagingSenderId: "1028160839543",
  appId: "1:1028160839543:web:0d3c14f5c2470be20b0b72",
  measurementId: "G-FFRVZJYQDC"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth();
export const db = getFirestore(app);
export const storage = getStorage(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNm-fWGDKJHUOItWOu11fJgDoy_B-G45E",
  authDomain: "meu-primeiro-app-28fed.firebaseapp.com",
  projectId: "meu-primeiro-app-28fed",
  storageBucket: "meu-primeiro-app-28fed.firebasestorage.app",
  messagingSenderId: "856488499121",
  appId: "1:856488499121:web:73b9b1c64fe26348a80f90"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export {db, auth};
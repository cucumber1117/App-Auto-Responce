// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaHhFvEU9hxZR7hxWJkiFU2ZrQ3k6Nd1k",
  authDomain: "auto-responce-1cb92.firebaseapp.com",
  projectId: "auto-responce-1cb92",
  storageBucket: "auto-responce-1cb92.firebasestorage.app",
  messagingSenderId: "29090933470",
  appId: "1:29090933470:web:b8341ea7ee5456f269704f",
  measurementId: "G-JYCMPHRMLP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
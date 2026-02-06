// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyApNSNKuVSWl6gQgU6fWQWURfEBISIcaz8",
    authDomain: "hotel-booking-d400e.firebaseapp.com",
    projectId: "hotel-booking-d400e",
    storageBucket: "hotel-booking-d400e.firebasestorage.app",
    messagingSenderId: "1067531762252",
    appId: "1:1067531762252:web:e905c1d53eaefacbb852e9",
    measurementId: "G-3HZRR5S6C2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, analytics, auth, db };

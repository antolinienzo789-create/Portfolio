import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";



const firebaseConfig = {

    apiKey: "AIzaSyA5x6QDbamBhWA3CTemC7db3zIvBuf9Bo8",
    authDomain: "portfolio-d9ce5.firebaseapp.com",
    projectId: "portfolio-d9ce5",
    storageBucket: "portfolio-d9ce5.firebasestorage.app",
    messagingSenderId: "646228273142",
    appId: "1:646228273142:web:d7afcb1c88576d91f149d7"

};



const app = initializeApp(firebaseConfig);


// FIRESTORE

export const db = getFirestore(app);


// AUTHENTIFICATION

export const auth = getAuth(app);
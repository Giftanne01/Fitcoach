import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBfZMG49QMCit421JIdk4ydAbw8v6jpAyQ",
  authDomain: "fitcoach-af9f1.firebaseapp.com",
  projectId: "fitcoach-af9f1",
  storageBucket: "fitcoach-af9f1.firebasestorage.app",
  messagingSenderId: "1018080500273",
  appId: "1:1018080500273:web:880d90da4aca855ca69310"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
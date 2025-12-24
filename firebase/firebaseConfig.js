// firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBGtZC2D1hBEdD53Tg2DEtNMV_P0SCToLA",
  authDomain: "novaapp-5ed02.firebaseapp.com",
  projectId: "novaapp-5ed02",
  storageBucket: "novaapp-5ed02.firebasestorage.app",
  messagingSenderId: "686116568202",
  appId: "1:686116568202:web:4e9814155b78dde24d0173"
};

// Initialize Firebase App
let app;
try {
  app = initializeApp(firebaseConfig);
  console.log("Firebase initialized successfully!");
} catch (error) {
  console.warn("Firebase app initialization error:", error.message);
}

// Initialize Auth with AsyncStorage persistence (Expo-compatible)
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
  console.log("Firebase Auth initialized with AsyncStorage persistence!");
} catch (error) {
  console.warn("Firebase Auth initialization error:", error.message);
}

// Initialize Firestore
let db;
try {
  db = getFirestore(app);
  console.log("Firestore initialized successfully!");
} catch (error) {
  console.warn("Firestore initialization error:", error.message);
}

export { auth, db };
export default app;

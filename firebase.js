import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    getReactNativePersistence,
    initializeAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyARYdNaXAtEa-H_vFgWdh0dj0hvbLIMmms",
  authDomain: "clinic-online-app.firebaseapp.com",
  projectId: "clinic-online-app",
  storageBucket: "clinic-online-app.firebasestorage.app",
  messagingSenderId: "427709769672",
  appId: "1:427709769672:web:542bd1de1e7e58d6aa02fd",
  measurementId: "G-6425J359QD"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);

export {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
};


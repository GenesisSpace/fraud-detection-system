import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your Firebase config
// Get this from Firebase Console > Project Settings > General
const firebaseConfig = {
  apiKey: "AIzaSyD9rybOAA3B8STEF3EGnD3wlb5jI9mWmTU",
  authDomain: "frauddetectionsystem-27de0.firebaseapp.com",
  databaseURL: "https://frauddetectionsystem-27de0-default-rtdb.firebaseio.com",
  projectId: "frauddetectionsystem-27de0",
  storageBucket: "frauddetectionsystem-27de0.firebasestorage.app",
  messagingSenderId: "587365971298",
  appId: "1:587365971298:web:f68762a14a39f545e9a83b",
  measurementId: "G-CL029FM3M9"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);

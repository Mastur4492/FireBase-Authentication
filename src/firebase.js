// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// TODO: Replace with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-OEHiD-gvWo6TaVEq5K3z0uPDUlZzjHA",
  authDomain: "lastprojectreact-959a6.firebaseapp.com",
  databaseURL: "https://lastprojectreact-959a6-default-rtdb.firebaseio.com/", // <-- Added this line
  projectId: "lastprojectreact-959a6",
  storageBucket: "lastprojectreact-959a6.firebasestorage.app",
  messagingSenderId: "83386760714",
  appId: "1:83386760714:web:38308a0e28e6a49262a9f3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

export default app;

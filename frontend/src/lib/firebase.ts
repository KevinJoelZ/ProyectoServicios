import { initializeApp, getApps, getApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCVSsDC3cTxe_nM8ppSedF02vm0kBL5M-A",
  authDomain: "proyecto-servicios-7d582.firebaseapp.com",
  projectId: "proyecto-servicios-7d582",
  storageBucket: "proyecto-servicios-7d582.firebasestorage.app",
  messagingSenderId: "165797875179",
  appId: "1:165797875179:web:dbff0a1b82bc3c90275dae",
  measurementId: "G-F87Y3M6CJW",
  databaseURL: "https://proyecto-servicios-7d582-default-rtdb.firebaseio.com"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const database = getDatabase(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, database, auth, googleProvider };

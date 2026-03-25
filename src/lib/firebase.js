import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInAnonymously, 
  onAuthStateChanged, 
  signInWithCustomToken 
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  serverTimestamp, 
  onSnapshot, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  query, 
  getDocs, 
  deleteDoc 
} from "firebase/firestore";
import { defaultFirebaseConfig } from "../constants";

const firebaseConfig = defaultFirebaseConfig;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const APP_ID = "6v6m_v1";

export { 
  app,
  auth, 
  db, 
  signInAnonymously, 
  onAuthStateChanged, 
  signInWithCustomToken,
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  getDocs,
  deleteDoc
};

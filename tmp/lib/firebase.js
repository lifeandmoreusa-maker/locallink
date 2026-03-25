"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _app = require('firebase/app');





var _auth = require('firebase/auth');













var _firestore = require('firebase/firestore');
var _constants = require('../constants');

const firebaseConfig = _constants.defaultFirebaseConfig;

const app = _app.initializeApp.call(void 0, firebaseConfig);
const auth = _auth.getAuth.call(void 0, app);
const db = _firestore.getFirestore.call(void 0, app);


















exports.auth = auth; exports.db = db; exports.signInAnonymously = _auth.signInAnonymously; exports.onAuthStateChanged = _auth.onAuthStateChanged; exports.signInWithCustomToken = _auth.signInWithCustomToken; exports.collection = _firestore.collection; exports.addDoc = _firestore.addDoc; exports.serverTimestamp = _firestore.serverTimestamp; exports.onSnapshot = _firestore.onSnapshot; exports.doc = _firestore.doc; exports.getDoc = _firestore.getDoc; exports.setDoc = _firestore.setDoc; exports.updateDoc = _firestore.updateDoc; exports.query = _firestore.query; exports.getDocs = _firestore.getDocs; exports.deleteDoc = _firestore.deleteDoc;

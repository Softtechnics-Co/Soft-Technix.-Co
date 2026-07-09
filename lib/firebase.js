import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCB68DEQjlBqcTn7Yv5Rj2iNxf40DxmHrI",
  authDomain: "softtechnix-1cce1.firebaseapp.com",
  projectId: "softtechnix-1cce1",
  storageBucket: "softtechnix-1cce1.appspot.com",
  messagingSenderId: "40284211739",
  appId: "1:40284211739:web:6917886a7562b64d16c6be",
  measurementId: "G-3F8FQSSY4R",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const functions = getFunctions(app);
export const storage = getStorage(app);

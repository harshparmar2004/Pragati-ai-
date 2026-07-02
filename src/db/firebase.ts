import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  projectId: "augmented-city-492906-t9",
  appId: "1:619381242101:web:b14eb031ec198709cfadbc",
  apiKey: "AIzaSyDlvBSXEwISYKYNdAfvrNNTMKFyNj-40Gs",
  authDomain: "augmented-city-492906-t9.firebaseapp.com",
  storageBucket: "augmented-city-492906-t9.firebasestorage.app",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-beb27c5b-a573-4147-bef2-bcaf6d895dbb");
export const storage = getStorage(app);

import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import {getFirestore, collection} from "firebase/firestore";

const firebaseConfig = {
  apiKey: 'AIzaSyDsIaspADLLedzFELr7ZRIQMgRqlDcgkig',
  authDomain: 'usine-bdg-queue.firebaseapp.com',
  projectId: 'usine-bdg-queue',
  storageBucket: 'usine-bdg-queue.firebasestorage.app',
  messagingSenderId: '1030712949046',
  appId: '1:1030712949046:web:51dcd19dce9172eba75b97',
  measurementId: 'G-5XGGZT1MML',
};

const app = initializeApp(firebaseConfig);
//getAnalytics(app);
export const dbFirestore = getFirestore(app);
export const dbCollection = (docPath: string) => collection(dbFirestore, docPath);

import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import {getFirestore, collection} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCd1RnPb8fn1ykqBo7Ic5lHQdZWOFpi9aI",
    authDomain: "monama-zela.firebaseapp.com",
    projectId: "monama-zela",
    storageBucket: "monama-zela.firebasestorage.app",
    messagingSenderId: "206168500040",
    appId: "1:206168500040:web:8d798e2c2705ac0957f57d",
    measurementId: "G-VWB24K0TS9"
};

const app = initializeApp(firebaseConfig);
//getAnalytics(app);
export const dbFirestore = getFirestore(app);
export const dbCollection = (docPath: string) => collection(dbFirestore, docPath);

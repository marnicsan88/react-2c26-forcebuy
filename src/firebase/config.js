import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD61Q6qm7w3TEWhQ4CNiXOwhS_88YoviF0",
  authDomain: "forcebuy-a8927.firebaseapp.com",
  projectId: "forcebuy-a8927",
  storageBucket: "forcebuy-a8927.firebasestorage.app",
  messagingSenderId: "14802886186",
  appId: "1:14802886186:web:d4f41909d5b5403711ed53"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app)

export {db,auth}
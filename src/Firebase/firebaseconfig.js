
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDuP64yfxUHwL1N6EK4fKyFIXf3GuZo1Fk",
  authDomain: "days-test-project.firebaseapp.com",
  projectId: "days-test-project",
  storageBucket: "days-test-project.firebasestorage.app",
  messagingSenderId: "828631497510",
  appId: "1:828631497510:web:b6abd7085e821f0f9a5fe7"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export{auth,db}
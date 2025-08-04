
import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyB8ZRwuuNwUOBPBLEiPlWvHu4uajiX7yBw",
  authDomain: "netf-7c29e.firebaseapp.com",
  projectId: "netf-7c29e",
  storageBucket: "netf-7c29e.firebasestorage.app",
  messagingSenderId: "124663933380",
  appId: "1:124663933380:web:ee3479d1697624fb281c91",
  measurementId: "G-JDETCL9P33"
};

const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
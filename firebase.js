import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc, db} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA818s0l5JYsAgAw2qsffH4Z3g-I0W--9Q",
  authDomain: "ghar-ka-coder.firebaseapp.com",
  projectId: "ghar-ka-coder",
  storageBucket: "ghar-ka-coder.appspot.com",
  messagingSenderId: "506488785058",
  appId: "1:506488785058:android:5c534fd138b0b77f426ffb",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };

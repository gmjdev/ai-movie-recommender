// Firebase App (the core Firebase SDK) is always required
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { logger } from "../app-util";
import { LoginReq } from "./schema";

// Add the Firebase products and methods that you want to use

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MSG_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const log = logger.child({ module: "FirebaseAuth" });

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Analytics and get a reference to the service
// const analytics = getAnalytics(app);

export const auth = getAuth(app);

export const login = async (option: LoginReq) => {
  if (auth.currentUser) {
    log.debug("User already logged in");
    return auth.currentUser;
  }
  const loggedInUser = await signInWithEmailAndPassword(
    auth,
    option.email,
    option.phrase
  );
  return loggedInUser.user;
};

export const logout = async () => {
  await signOut(auth);
};

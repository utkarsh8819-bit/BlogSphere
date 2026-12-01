import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDVSggxhMoNrU2ousAaEmm8SDFiIh8YOYI",
  authDomain: "blogshpere-88ef2.firebaseapp.com",
  projectId: "blogshpere-88ef2",
  storageBucket: "blogshpere-88ef2.firebasestorage.app",
  messagingSenderId: "950415845465",
  appId: "1:950415845465:web:6c3fed017357ba8f8fe948",
  measurementId: "G-XM0TR3EZV2"
  };

const app = initializeApp(firebaseConfig);

// google auth

const provider = new GoogleAuthProvider();

const auth = getAuth();

export const authWithGoogle = async () => {

    let user = null;

    await signInWithPopup(auth, provider)
    .then((result) => {
        user = result.user
    })
    .catch((err) => {
        console.log(err)
    })

    return user;
}
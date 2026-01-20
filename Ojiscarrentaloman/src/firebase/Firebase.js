// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyAvxBuz6SOUmd2b0nT1MJWcCJotEYqSHFs",
//   authDomain: "rtg-car-rental.firebaseapp.com",
//   projectId: "rtg-car-rental",
//   storageBucket: "rtg-car-rental.firebasestorage.app",
//   messagingSenderId: "820218899703",
//   appId: "1:820218899703:web:a68091896be964f15a37f2",
//   measurementId: "G-CN9NL30T9G"
// };



const firebaseConfig = {
  apiKey: "AIzaSyDzjoIhRs33eTPsWmDbtaalF77UZzQaNJA",
  authDomain: "ojiscarrental-e002c.firebaseapp.com",
  projectId: "ojiscarrental-e002c",
  storageBucket: "ojiscarrental-e002c.firebasestorage.app",
  messagingSenderId: "322270247673",
  appId: "1:322270247673:web:3efab004e05bd8054a8028",
  measurementId: "G-EJMX0T2BTK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
export { auth, googleProvider };






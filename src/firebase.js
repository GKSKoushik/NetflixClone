// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { ToastContainer, toast } from 'react-toastify';

const firebaseConfig = {
  apiKey: "AIzaSyBFzPfshtTxtNE_OvTMlu-EEQaghiJpMMo",
  authDomain: "netflixclone-dd810.firebaseapp.com",
  projectId: "netflixclone-dd810",
  storageBucket: "netflixclone-dd810.firebasestorage.app",
  messagingSenderId: "346496665312",
  appId: "1:346496665312:web:3668a1c62c29ee5882b285",
  measurementId: "G-NB70PZPN9G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth();
const db= getFirestore();

const signup=async(name,email,password)=>{
    try{
        const res =await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        });

    }
    catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }

}

const login =async(email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password)
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const logout=()=>{
    signOut(auth)
}

export {auth,db,login,logout,signup}

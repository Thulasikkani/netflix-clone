import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import {addDoc, collection, getFirestore} from 'firebase/firestore'
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDvHJIjR2n9DPhfApvemN7AHHLZ-Qym36M",
  authDomain: "netflix-clone-2b3fb.firebaseapp.com",
  projectId: "netflix-clone-2b3fb",
  storageBucket: "netflix-clone-2b3fb.firebasestorage.app",
  messagingSenderId: "436780387661",
  appId: "1:436780387661:web:7bd5d291e4dd4ebb033b04",
  measurementId: "G-TSFTTL0WPC"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app)
const db=getFirestore(app)


const signup = async(name,email,password)=>{
    try{
        const res = await createUserWithEmailAndPassword(auth,email,password)
        const user = res.user
        await addDoc(collection(db,"user",{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        }))
    } catch(error){
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}
const login = async(email,password)=>{
    try{
       await signInWithEmailAndPassword(auth,email,password)
    }catch(error){
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}
const logout=()=>{
    signOut(auth)
}
export { auth, db, login, signup, logout}
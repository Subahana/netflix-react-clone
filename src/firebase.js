import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth/cordova";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { createUserWithEmailAndPassword, EmailAuthProvider, signInWithEmailAndPassword, signOut } from "firebase/auth/web-extension";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDcwl0S8cIdB3LoEbFnVLvfxsPHMKqGUWg",
  authDomain: "netflix-clone-react-9758e.firebaseapp.com",
  projectId: "netflix-clone-react-9758e",
  storageBucket: "netflix-clone-react-9758e.firebasestorage.app",
  messagingSenderId: "244244363209",
  appId: "1:244244363209:web:bd7a1bbfc7f045edec5a18",
  measurementId: "G-M1CBRESV9F"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) =>{
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db,'user'),{
            uid:user.uid,
            name,
            EmailAuthProvider: 'local',
            email,
        })
    } catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}

const login = async (email,password) =>{
    try{
        await signInWithEmailAndPassword(auth,email,password)
    }catch(error){
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}

const logout = () =>{
    signOut(auth)
}
export {auth,db,login,signup,logout}
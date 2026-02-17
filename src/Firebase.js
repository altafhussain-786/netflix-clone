
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth/web-extension";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyCIzqL-Qou4sri9HPPYlPURKIm7X7BLick",
  authDomain: "netflix-clone-e9fd2.firebaseapp.com",
  projectId: "netflix-clone-e9fd2",
  storageBucket: "netflix-clone-e9fd2.firebasestorage.app",
  messagingSenderId: "558273218977",
  appId: "1:558273218977:web:6578f5f55c6de53d4e23e0"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(name, email, password)=>{
    try {
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user;
       await addDoc(collection(db, "user"),{
            uid: user.uid,
            name,
            authProvider: "local",
            email
        })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const login = async (email, password) =>{
 try {
    await signInWithEmailAndPassword(auth, email, password);
 } catch (error) {
    console.log(error);
     toast.error(error.code.split('/')[1].split('-').join(" "));
 }
}

const logout = () =>{
    signOut(auth);
}

export{auth, db, logout, login,signup}
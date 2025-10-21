import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword,
     getAuth,
     signInWithEmailAndPassword,
     signOut } from "firebase/auth";
import { addDoc,
     collection, 
     getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyByo0TCrw8bphqFtqVrGHDp0xYeqx26xhI",
  authDomain: "netflix-clone-by-jeeva.firebaseapp.com",
  projectId: "netflix-clone-by-jeeva",
  storageBucket: "netflix-clone-by-jeeva.firebasestorage.app",
  messagingSenderId: "311643880267",
  appId: "1:311643880267:web:2f574f45e09b22d1af86ce"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

//signUpFunction
const signup=async(name,email,password)=>{
    try{
       const res= await createUserWithEmailAndPassword(auth,email,password);
       const user=res.user;
       await addDoc(collection(db,"users"),{
        uid:user.uid,
        name,
        authProvider:'local',
        email,
       })
    }catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

//login function
const login=async(email, password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password)
    } catch (error) {
        console.log(error)
         toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

//logout function
const logout=()=>{
    signOut(auth);
}

export {auth,db,login,signup,logout};
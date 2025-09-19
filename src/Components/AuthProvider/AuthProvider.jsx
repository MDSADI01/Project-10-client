import React, { useEffect, useState } from 'react';
import AuthContext from '../AuthContext/AuthContext';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { app } from "../../Firebase/firebase.init";


const auth = getAuth(app);

const AuthProvider = ({children}) => {

    const [user,setUser] = useState([]);

    const signUp = (email,password) =>{
        return createUserWithEmailAndPassword(auth,email,password);
    };

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
        });

        return ()=>{
            unsubscribe();
        }
    },[]);

    const logOut = () =>{
        return signOut(auth);
    };

    const login = (email,password) =>{
        return signInWithEmailAndPassword(auth,email,password);;
    }


   const authData = {
    user,
    setUser,
    signUp,
    logOut,
    login
   }

    return (
     <AuthContext value={authData}>
        {children}
     </AuthContext>
    );
};

export default AuthProvider;
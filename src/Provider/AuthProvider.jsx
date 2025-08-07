import React, { createContext, useEffect, useState } from 'react';
import { getAuth,createUserWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged, signOut, signInWithPopup, GoogleAuthProvider, updateProfile } from "firebase/auth";
import app from '../Firebase/firebase.config';
import { signInWithEmailAndPassword } from 'firebase/auth/cordova';
export const AuthContext = createContext();



const auth = getAuth(app);
const googleprovider = new GoogleAuthProvider()
const AuthProvider = ({children}) => {
    
    const [loading, setLoading] = useState(true);
    const [user, setUser]=useState(null)

    const createUser =(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password);
    }

    const updateUser=(updatedData)=>{
        return updateProfile(auth.currentUser, updatedData);
    }
    const googleSignIn =()=>{
        setLoading(true)
        return signInWithPopup(auth, googleprovider);
    }
    const logInUser =(email, password)=> {
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password);
    }
    const resetPassword =(email)=>{
        setLoading(true)
        return sendPasswordResetEmail(auth,email)   
    }


    const SignOutUser =()=>{
        setLoading(true)
        return signOut(auth);
    }

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth, currentUser =>{
            // console.log("current user is in now onAuthState", currentUser)
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
            unSubscribe()
        }
    },[])
    const authData ={
        user,
        loading,
        setUser,
        createUser,
        logInUser,
        resetPassword,
        SignOutUser,
        googleSignIn,
        updateUser
    }

    return <AuthContext value={authData}>
        {children}
    </AuthContext>;
};

export default AuthProvider;
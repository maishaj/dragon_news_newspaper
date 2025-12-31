import React, { createContext, useEffect, useState } from 'react';
import app from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";


export const AuthContext=createContext();
const auth = getAuth(app);

const AuthProvider = ({children}) => {

    const [user,setUser]=useState(null);
    const[loading,setLoading]=useState(true);

    //register
    const createUser=(email,password)=>{

        setLoading(true);
       return createUserWithEmailAndPassword(auth,email,password);
    }

    //signIn
    const signIn=(email,password)=>{
       setLoading(true);
       return signInWithEmailAndPassword(auth,email,password);
    }

    // Observer
    useEffect(()=>{
       const unsubscribe= onAuthStateChanged(auth,(currentUser)=>{
           setUser(currentUser);
           setLoading(false);
        })

        return()=>{
            unsubscribe();
        }
    },[])

    //logout
    const logout=()=>{
        return signOut(auth);
    }

    //update user profile

    const updateUser=(updatedData)=>{
        return updateProfile(auth.currentUser,updatedData);
    }

    const authData={
        user,
        setUser,
        createUser,
        logout,
        signIn,
        loading,
        setLoading,
        updateUser,
    }

    return <AuthContext value={authData}>{children}</AuthContext>
};

export default AuthProvider;
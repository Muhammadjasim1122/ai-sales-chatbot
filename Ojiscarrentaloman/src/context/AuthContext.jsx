// src/context/AuthContext.js

import React, { createContext, useContext, useState, useEffect } from "react";
import {auth} from '../firebase/Firebase'
import { onAuthStateChanged, signOut } from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  // const logout = async () => {
  //   await signOut(auth);
  // };
  const logout = async () => {
  // console.log("Logging out...");
  await signOut(auth);
  // console.log("Logged out");
};

  return (
    <AuthContext.Provider value={{ user, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
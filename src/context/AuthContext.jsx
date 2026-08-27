import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { useDesignStore } from '../store/useDesignStore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authPage, setAuthPage] = useState(null); // null, 'login', 'register'

  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        if (result) {
          setUser(result.user);
          setAuthPage(null);
        }
      })
      .catch((error) => {
        console.error('Redirect result error:', error);
      });

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
      useDesignStore.getState().setAuthenticated(!!firebaseUser);
      if (firebaseUser) {
        await useDesignStore.getState().loadFromCloud(firebaseUser);
      }
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    setUser(result.user);
    useDesignStore.getState().setAuthenticated(true);
    setAuthPage(null);
  } catch (error) {
    if (error.code === 'auth/popup-blocked') {
      await signInWithRedirect(auth, googleProvider);
    } else {
      console.error('Google sign in error:', error);
      throw error;
    }
  }
};

const loginWithEmail = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    setUser(result.user);
    useDesignStore.getState().setAuthenticated(true);
    setAuthPage(null);
  } catch (error) {
    console.error('Email login error:', error);
    throw error;
  }
};

const registerWithEmail = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    setUser(result.user);
    useDesignStore.getState().setAuthenticated(true);
    setAuthPage(null);
  } catch (error) {
    console.error('Email register error:', error);
    throw error;
  }
};

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const openAuthPage = (page) => setAuthPage(page);
  const closeAuthPage = () => setAuthPage(null);

  const value = {
    user,
    loading,
    authPage,
    openAuthPage,
    closeAuthPage,
    signInWithGoogle,
    loginWithEmail,
    registerWithEmail,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
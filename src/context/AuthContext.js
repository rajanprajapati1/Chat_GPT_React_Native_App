// Authentication Context for ChatGPT Clone
// Manages user authentication state across the app

import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveUser, getUser, removeUser } from '../services/storageService';

const AuthContext = createContext(null);

export const useAuth = () => {
 const context = useContext(AuthContext);
 if (!context) {
  throw new Error('useAuth must be used within an AuthProvider');
 }
 return context;
};

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(null);
 const [isLoading, setIsLoading] = useState(true);
 const [isAuthenticated, setIsAuthenticated] = useState(false);

 // Check for existing user on app load
 useEffect(() => {
  checkUser();
 }, []);

 const checkUser = async () => {
  try {
   const savedUser = await getUser();
   if (savedUser) {
    setUser(savedUser);
    setIsAuthenticated(true);
   }
  } catch (error) {
   console.error('Error checking user:', error);
  } finally {
   setIsLoading(false);
  }
 };

 const login = async (email, password) => {
  try {
   // For demo purposes, we'll create a mock user
   // In production, this would call an authentication API
   const mockUser = {
    id: Date.now().toString(),
    name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
    email: email,
    avatar: null,
    createdAt: new Date().toISOString(),
   };

   await saveUser(mockUser);
   setUser(mockUser);
   setIsAuthenticated(true);
   return { success: true, user: mockUser };
  } catch (error) {
   console.error('Login error:', error);
   return { success: false, error: error.message };
  }
 };

 const signup = async (name, email, password) => {
  try {
   // For demo purposes, we'll create a mock user
   // In production, this would call an authentication API
   const mockUser = {
    id: Date.now().toString(),
    name: name,
    email: email,
    avatar: null,
    createdAt: new Date().toISOString(),
   };

   await saveUser(mockUser);
   setUser(mockUser);
   setIsAuthenticated(true);
   return { success: true, user: mockUser };
  } catch (error) {
   console.error('Signup error:', error);
   return { success: false, error: error.message };
  }
 };

 const logout = async () => {
  try {
   await removeUser();
   setUser(null);
   setIsAuthenticated(false);
   return { success: true };
  } catch (error) {
   console.error('Logout error:', error);
   return { success: false, error: error.message };
  }
 };

 const updateProfile = async (updates) => {
  try {
   const updatedUser = { ...user, ...updates };
   await saveUser(updatedUser);
   setUser(updatedUser);
   return { success: true, user: updatedUser };
  } catch (error) {
   console.error('Update profile error:', error);
   return { success: false, error: error.message };
  }
 };

 const value = {
  user,
  isLoading,
  isAuthenticated,
  login,
  signup,
  logout,
  updateProfile,
 };

 return (
  <AuthContext.Provider value={value}>
   {children}
  </AuthContext.Provider>
 );
};

export default AuthContext;

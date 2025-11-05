// src/contexts/AuthContext.jsx
import React, { createContext, useState, useEffect } from "react";

// 1️⃣ Create the context
export const AuthContext = createContext();

// 2️⃣ Define the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // store current user info
  const [loading, setLoading] = useState(true);

  // Example: load user from localStorage when app starts
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Example: login function
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Example: logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

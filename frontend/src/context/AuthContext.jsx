import React, { createContext, useContext, useEffect, useState } from "react";
import { loginRequest, registerRequest } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("waw_user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const persist = (userData) => {
    localStorage.setItem("waw_user", JSON.stringify(userData));
    setUser(userData);
  };

  const login = async (email, password) => {
    const data = await loginRequest(email, password);
    persist(data);
    return data;
  };

  const signup = async (firstName, lastName, email, password) => {
    const data = await registerRequest(firstName, lastName, email, password);
    persist(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("waw_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}

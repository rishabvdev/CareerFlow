import { createContext, useContext, useMemo, useState } from "react";
import { getCurrentUser, loginUser, signupUser } from "../services/authService.js";

const AuthContext = createContext(null);

const demoUser = {
  id: "demo",
  name: "Rishab Vishwakarma",
  email: "rishab@example.com",
  profileImage: ""
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("careerflow_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveSession = (data) => {
    localStorage.setItem("careerflow_token", data.token);
    localStorage.setItem("careerflow_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const data = await loginUser(payload);
      saveSession(data);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      const data = await signupUser(payload);
      saveSession(data);
    } finally {
      setLoading(false);
    }
  };

  const continueDemo = () => {
    const data = { token: "demo-token", user: demoUser };
    saveSession(data);
  };

  const refreshUser = async () => {
    if (localStorage.getItem("careerflow_token") === "demo-token") return;
    const data = await getCurrentUser();
    localStorage.setItem("careerflow_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const updateLocalUser = (nextUser) => {
    localStorage.setItem("careerflow_user", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("careerflow_token");
    localStorage.removeItem("careerflow_user");
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, login, signup, logout, continueDemo, refreshUser, updateLocalUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

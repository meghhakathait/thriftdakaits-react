import { createContext, useEffect, useRef, useState } from "react";
import api from "../api/config";
import { useNavigate } from "react-router";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const isLoggingOut = useRef(false);

  const [user, setUser] = useState(() => {
    const local = localStorage.getItem("tsuser");
    if (!local || local === "undefined") {
      return null;
    }
    try {
      return JSON.parse(local);
    } catch (e) {
      localStorage.removeItem("tsuser");
      return null;
    }
  });

  const userStatus = async () => {
    try {
      const response = await api.get("/auth/me");
      console.log(response.data);
      const userData = response?.data?.user ?? null;
      setUser(response.data.user);
      if (userData) {
        localStorage.setItem("tsuser", JSON.stringify(userData));
      } else {
        localStorage.removeItem("tsuser");
      }
    } catch (error) {
      localStorage.removeItem("tsuser");
      localStorage.removeItem("tstoken");
      setUser(null);
    }
  };
  useEffect(() => {
    const token = localStorage.getItem("tstoken");
    if (!token || token === "undefined") {
      return;
    }
    userStatus();
  }, []);

  const register = async (formData) => {
    isLoggingOut.current = false;
    const response = await api.post("/auth/register", formData);
    localStorage.setItem("tstoken", response.data.token);
    localStorage.setItem("tsuser", JSON.stringify(response.data.user));
    setUser(response.data.user);
    return response.data.user;
  };

  const login = async (formData) => {
    isLoggingOut.current = false;
    const response = await api.post("/auth/login", formData);
    localStorage.setItem("tstoken", response.data.token);
    localStorage.setItem("tsuser", JSON.stringify(response.data.user));
    setUser(response.data.user);
    return response.data.user;
  };

  const logout = async () => {
    isLoggingOut.current = true;
    try {
    await api.post("/auth/logout");
  } catch (error) {
    console.log(error);
  } finally {
    localStorage.removeItem("tsuser");
    localStorage.removeItem("tstoken");
    setUser(null);
    navigate("/");
  }
}

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

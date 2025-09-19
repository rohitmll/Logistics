import { createContext, useState, useEffect } from "react";
import {
  login as loginApi,
  logout as logoutApi,
  getCurrentUser,
} from "../services/authApi";
import { getErrorMessage } from "../utils/errorUtils";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();
        setRole(res.user.role);
        setUser(res.user);
      } catch (err) {
        setRole(null);
        setUser(null);
        const msg = getErrorMessage(err, "Failed to fetch user info");
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await loginApi({ email, password });
      setUser(res.user);
      setRole(res.user.role);
      return res.user;
    } catch (err) {
      const msg = getErrorMessage(err, "Login failed");
      toast.error(msg);
      throw err;
    }
  };

  const logout = async () => {
    await logoutApi();
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, role, login, logout, setUser, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

import { useEffect, useState } from "react";
import { AuthContext, useToast } from "./context.js";
import { getCurrentUser, logoutUser } from "../api/authApi.js";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const toast = useToast();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const res = await getCurrentUser();
        setUser(res?.data?.user || null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      const res = await logoutUser();
      if (res?.data?.success) {
        setUser(null);
      }
      toast.success(res?.data?.message || "Logout Successful.");
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || "Logout failed!"
      toast.error(msg);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authApi, getStoredToken, setStoredToken } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [initializing, setInitializing] = useState(true);

  const logout = useCallback(() => {
    setStoredToken("");
    setToken("");
    setUser(null);
  }, []);

  // Verify stored JWT on initial load
  useEffect(() => {
    const existing = getStoredToken();
    if (!existing) {
      setInitializing(false);
      return;
    }

    authApi
      .me()
      .then((res) => {
        setUser(res.user);
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setInitializing(false);
      });
  }, [logout]);

  const login = useCallback(async (credentials) => {
    const res = await authApi.login(credentials);
    setStoredToken(res.token);
    setToken(res.token);
    setUser(res.user);
    return res;
  }, []);

  const register = useCallback(async (details) => {
    const res = await authApi.register(details);
    setStoredToken(res.token);
    setToken(res.token);
    setUser(res.user);
    return res;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        initializing,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}

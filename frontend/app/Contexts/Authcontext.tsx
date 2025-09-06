// contexts/AuthContext.tsx
"use client";
import { getCookie, deleteCookie, hasCookie } from "cookies-next";
import { createContext, useState, useContext, useEffect, useCallback } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  user: any;
  setUser: (user: any) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  user: null,
  setUser: () => {},
  logout: () => {},
  isLoading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Function to verify token with backend using Authorization header
  const verifyToken = useCallback(async (token: string) => {
    try {
      const response = await fetch("http://localhost:4000/api/verify-token", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (response.ok) {
        const userData = await response.json();
        setIsLoggedIn(true);
        setUser(userData);
        return true;
      } else {
        deleteCookie("authToken", { path: '/' });
        try { localStorage.removeItem('authToken'); } catch {}
        setIsLoggedIn(false);
        setUser(null);
        return false;
      }
    } catch (error) {
      deleteCookie("authToken", { path: '/' });
      try { localStorage.removeItem('authToken'); } catch {}
      setIsLoggedIn(false);
      setUser(null);
      return false;
    }
  }, []);

  // Function to verify using HttpOnly cookie (no readable token required)
  const verifyWithSession = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:4000/api/verify-token", {
        method: "GET",
        credentials: "include",
      });
      if (response.ok) {
        const userData = await response.json();
        setIsLoggedIn(true);
        console.log(userData,"userData")
        setUser(userData);
        return true;
      }
      setIsLoggedIn(false);
      setUser(null);
      return false;
    } catch (e) {
      setIsLoggedIn(false);
      setUser(null);
      return false;
    }
  }, []);

  // Function to check login status
  const checkAuthStatus = useCallback(async () => {
    setIsLoading(true);

    // 1) Try token from localStorage (non-HttpOnly)
    let token: string | null = null;
    try { token = localStorage.getItem('authToken'); } catch {}
    console.log("token",token)

    if (token) {
      await verifyToken(token);
    } else {
      // 2) Fall back to session-based verification (HttpOnly cookie)
      await verifyWithSession();
    }

    setIsLoading(false);
  }, [verifyToken, verifyWithSession]);

  useEffect(() => {
    const timer = setTimeout(() => {
      checkAuthStatus();
    }, 100);
    return () => clearTimeout(timer);
  }, [checkAuthStatus]);

  const logout = useCallback(() => {
    deleteCookie("authToken", { path: '/' });
    try { localStorage.removeItem('authToken'); } catch {}
    setIsLoggedIn(false);
    setUser(null);
    fetch("http://localhost:4000/api/logout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
  }, []);

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      setIsLoggedIn, 
      user, 
      setUser, 
      logout,
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
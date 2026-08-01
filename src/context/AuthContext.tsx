import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export const ADMIN_EMAIL = 'assanryan@gmail.com';
export const ADMIN_PASSWORD = 'assanryan123@';

const AUTH_STORAGE_KEY = 'dariagadir_admin_auth';

interface AuthContextValue {
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    let stored = false;
    try {
      stored = localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      stored = false;
    }
    setIsAuthenticated(stored);
  }, []);

  const login = (email: string, password: string): boolean => {
    const valid = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
    if (valid) {
      setIsAuthenticated(true);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      } catch {
        // session-only authentication when storage is unavailable
      }
    }
    return valid;
  };

  const logout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, 'false');
    } catch {
      // storage unavailable, keep in-memory state
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

import { createContext, useContext, useEffect, useState } from 'react';
import authService from '@/services/authService.js';
import {
  getStoredToken,
  getStoredUser,
  removeStoredToken,
  removeStoredUser,
  setStoredToken,
  setStoredUser,
} from '@/utils/storage.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => getStoredUser());
  const [role, setRole] = useState(() => getStoredUser()?.role || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      setStoredToken(token);
    } else {
      removeStoredToken();
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      setStoredUser(user);
      setRole((prevRole) => prevRole || user.role || null);
    } else {
      removeStoredUser();
      setRole(null);
    }
  }, [user]);

  useEffect(() => {
    const loadProfile = async () => {
      if (!token) return;
      try {
        const response = await authService.profile();
        setUser(response.user);
      } catch {
        setToken(null);
        setUser(null);
      }
    };

    loadProfile();
  }, [token]);

  const login = async (payload) => {
    setLoading(true);
    try {
      const response = await authService.login(payload);
      setToken(response.token);
      setStoredToken(response.token);
      setUser(response.user);
      setRole(response.role || response.user?.role || null);
      return response;
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => authService.register(formData);

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore errors on logout cleanup
    }
    setToken(null);
    setUser(null);
    setRole(null);
  };

  const getProfile = async () => {
    const response = await authService.profile();
    setUser(response.user);
    return response;
  };

  const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider value={{ user, token, role, isAuthenticated, loading, login, logout, register, getProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

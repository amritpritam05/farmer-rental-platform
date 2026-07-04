/**
 * context/AuthContext.js
 * ------------------------------------------------------------------
 * Provides `user`, `isLoading`, `login()`, `register()`, `logout()`
 * to the entire app via React Context — so any screen can call
 * `useAuth()` instead of prop-drilling auth state down through
 * every navigator level.
 * ------------------------------------------------------------------
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/authApi';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // true while we check for an existing session on app boot

  // On app start, check if a token was already saved from a previous
  // session so the user doesn't have to log in every single time.
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = await storage.getToken();
        if (!token) {
          setIsLoading(false);
          return;
        }
        // Validate the token is still good by asking the backend who we are.
        const { data } = await authApi.getMe();
        setUser(data.data.user);
      } catch (error) {
        // Token was invalid/expired — the axios interceptor already
        // cleared storage, so we just make sure local state matches.
        await storage.clear();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    bootstrap();
  }, []);

  const register = async ({ name, email, phone, password, role }) => {
    const { data } = await authApi.register({ name, email, phone, password, role });
    await storage.saveToken(data.data.token);
    await storage.saveUser(data.data.user);
    setUser(data.data.user);
    return data;
  };

  const login = async ({ email, password }) => {
    const { data } = await authApi.login({ email, password });
    await storage.saveToken(data.data.token);
    await storage.saveUser(data.data.user);
    setUser(data.data.user);
    return data;
  };

  const logout = async () => {
    try {
      await authApi.logout(); // best-effort server call; see backend notes on stateless JWT logout
    } catch (error) {
      // Even if the network call fails, we still want to log the user
      // out locally — don't block logout on connectivity.
    } finally {
      await storage.clear();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

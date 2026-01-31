import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import api from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const storedAdmin = localStorage.getItem('admin');

      if (token && storedAdmin) {
        try {
          const res = await api.get('/auth/me');
          setAdmin(res.data.admin);
          localStorage.setItem('admin', JSON.stringify(res.data.admin));
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('admin');
          setAdmin(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Request OTP
  const requestOTP = useCallback(async (email) => {
    try {
      const res = await api.post('/auth/request-otp', { email });
      return { success: true, message: res.data.message };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to send OTP',
      };
    }
  }, []);

  // Verify OTP and login
  const verifyOTP = useCallback(async (email, otp) => {
    try {
      const res = await api.post('/auth/verify-otp', { email, otp });
      const token = res.data.token;
      const adminData = res.data.admin;

      localStorage.setItem('token', token);
      localStorage.setItem('admin', JSON.stringify(adminData));
      setAdmin(adminData);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Invalid OTP',
      };
    }
  }, []);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    setAdmin(null);
  }, []);

  const value = useMemo(
    () => ({
      admin,
      loading,
      requestOTP,
      verifyOTP,
      logout,
    }),
    [admin, loading, requestOTP, verifyOTP, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

import React, { createContext, useContext, useState, useEffect } from 'react';

const AUTH_KEY = 'shifit_admin_auth_v1';

// Admin credentials
const ADMIN_CREDENTIALS = {
  email: 'admin@shifitlabs.com',
  username: 'admin',
  password: 'shifit2026'
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to read admin auth from localStorage:', e);
    }
    return null;
  });

  const login = (emailOrUsername, password) => {
    const input = (emailOrUsername || '').trim().toLowerCase();
    const isEmailMatch = input === ADMIN_CREDENTIALS.email.toLowerCase();
    const isUserMatch = input === ADMIN_CREDENTIALS.username.toLowerCase();
    const isPassMatch = password === ADMIN_CREDENTIALS.password;

    if ((isEmailMatch || isUserMatch) && isPassMatch) {
      const user = {
        name: 'Chief Technology Director',
        email: ADMIN_CREDENTIALS.email,
        role: 'Super Admin',
        token: `shifit-token-${Date.now()}`,
        loginTime: new Date().toISOString()
      };
      setAdminUser(user);
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      return { success: true };
    } else {
      return { 
        success: false, 
        error: 'Invalid administrator credentials. Access restricted.' 
      };
    }
  };

  const demoLogin = () => {
    return login(ADMIN_CREDENTIALS.email, ADMIN_CREDENTIALS.password);
  };

  const logout = () => {
    setAdminUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        adminUser,
        isAuthenticated: !!adminUser,
        login,
        demoLogin,
        logout,
        adminEmail: ADMIN_CREDENTIALS.email,
        adminPassword: ADMIN_CREDENTIALS.password
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

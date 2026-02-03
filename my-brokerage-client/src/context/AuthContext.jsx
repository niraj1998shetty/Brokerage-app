import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (email, mobile, password, role) => {
    const userData = {
      email,
      mobile,
      role,
      name: role === 'Admin' ? 'Administrator' : `Vendor ${mobile}`,
    };
    
    // For vendors, add vendor ID
    if (role === 'Vendor') {
      userData.vendorId = mobile; // Using mobile as vendor ID
    }
    
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

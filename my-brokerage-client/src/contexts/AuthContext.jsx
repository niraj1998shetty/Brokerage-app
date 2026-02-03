import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContextProvider';

// Dummy user data for authentication
const DUMMY_USERS = [
  {
    id: '1',
    name: 'Admin User',
    mobile: '9999999999',
    email: 'admin@brokerage.com',
    role: 'Admin',
  },
  {
    id: '2',
    name: 'Raj Furniture',
    mobile: '9876543210',
    email: 'vendor1@brokerage.com',
    role: 'Vendor',
  },
  {
    id: '3',
    name: 'Premium Interiors',
    mobile: '9876543211',
    email: 'vendor2@brokerage.com',
    role: 'Vendor',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (err) {
        console.error('Failed to parse stored user:', err);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (mobile) => {
    try {
      setError(null);
      setLoading(true);
      
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      // Simple validation: check if user exists in dummy data
      // Password is ignored for demo purposes
      const userData = DUMMY_USERS.find((u) => u.mobile === mobile);
      
      if (userData) {
        // Store user and token in localStorage
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', `dummy-token-${userData.id}`);
        
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true, user: userData };
      } else {
        const errorMessage = 'Invalid mobile number or password';
        setError(errorMessage);
        return { success: false, message: errorMessage };
      }
    } catch (err) {
      const errorMessage = 'Login failed';
      setError(errorMessage);
      console.error('Login error:', err);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, mobile, password, name, role = 'Vendor') => {
    try {
      setError(null);
      setLoading(true);
      
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      // Simple validation: check if mobile already exists
      const existingUser = DUMMY_USERS.find((u) => u.mobile === mobile);
      
      if (existingUser) {
        const errorMessage = 'Mobile number already registered';
        setError(errorMessage);
        return { success: false, message: errorMessage };
      }
      
      // Create new user
      const newUser = {
        id: `${DUMMY_USERS.length + 1}`,
        name,
        mobile,
        email,
        role,
      };
      
      // Add to dummy users
      DUMMY_USERS.push(newUser);
      
      // Store user and token in localStorage
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('token', `dummy-token-${newUser.id}`);
      
      setUser(newUser);
      setIsAuthenticated(true);
      return { success: true, user: newUser };
    } catch (err) {
      const errorMessage = 'Registration failed';
      setError(errorMessage);
      console.error('Registration error:', err);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

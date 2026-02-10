// src/utils/auth.js - COMPLETE VERSION

// Check if user is logged in
export const isLoggedIn = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};

// Get authentication token
export const getToken = () => {
  return localStorage.getItem('token');
};

// Get current user data
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

// Get auth headers for API requests
export const getAuthHeaders = () => {
  const token = getToken();
  
  if (!token) {
    console.warn('⚠️ No token found - user may not be authenticated');
    return {
      'Content-Type': 'application/json'
    };
  }
  
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

// Save login data
export const saveAuthData = (token, user) => {
  if (!token || !user) {
    console.error('❌ Cannot save auth data - token or user missing');
    return false;
  }
  
  try {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    console.log('✅ Auth data saved successfully');
    return true;
  } catch (error) {
    console.error('❌ Error saving auth data:', error);
    return false;
  }
};

// Logout user
export const logout = () => {
  try {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('✅ User logged out successfully');
    return true;
  } catch (error) {
    console.error('❌ Error during logout:', error);
    return false;
  }
};
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // 1. Get user data from localStorage
  const userString = localStorage.getItem('user');
  
  // 2. Check if a user is logged in
  const isLoggedIn = !!userString;

  // 3. If logged in, allow access. Otherwise, redirect to the login page.
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
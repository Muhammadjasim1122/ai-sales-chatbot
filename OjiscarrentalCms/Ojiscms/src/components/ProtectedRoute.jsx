// ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const userId = sessionStorage.getItem('userId');
  return userId ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;

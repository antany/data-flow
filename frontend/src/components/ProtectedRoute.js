import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // You can show a loading spinner here while checking auth
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;

import React from 'react';
import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../utils/storage';

const ProtectedRoute = ({ children }) => {
  const loggedIn = isLoggedIn();

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

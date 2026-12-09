import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import auth from './auth-helper';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const location = useLocation();

  if (!auth.isAuthenticated()) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }
  if (adminOnly && !auth.isAdmin()) {
    return <Navigate to="/projects" replace />;
  }
  return children;
};

export default PrivateRoute;

import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    // Not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in but role not allowed → redirect to their dashboard
    switch (user.role) {
      case "admin":
        return <Navigate to="/admin" replace />;
      case "farmer":
        return <Navigate to="/farmer/dashboard" replace />;
      case "buyer":
        return <Navigate to="/products" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }

  return children; // allowed
};

export default ProtectedRoute;

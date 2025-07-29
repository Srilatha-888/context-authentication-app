import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { user, loading, error } = useSelector((state) => state.auth);
  const location = useLocation();

  // Show loading state
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem',
        color: '#666'
      }}>
        Loading...
      </div>
    );
  }
  
  // Redirect to login if not authenticated
  if (!user) {
    // Store the current location they were trying to access
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  
  // If authenticated, render the children
  return children;
}

export default ProtectedRoute;

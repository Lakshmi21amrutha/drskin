// src/components/ProtectedRoute.jsx
// This component protects pages that require login
import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../utils/auth';

function ProtectedRoute({ children }) {
  // Check if user is logged in
  if (!isLoggedIn()) {
    // If not logged in, redirect to auth page
    return <Navigate to="/auth" replace />;
  }

  // If logged in, show the protected page
  return children;
}

export default ProtectedRoute;
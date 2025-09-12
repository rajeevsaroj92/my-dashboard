// ProtectedRoute.js
import { Navigate } from "react-router-dom";
import { checkAuth } from "../utils/Auth";

function ProtectedRoute({ children }) {
  const isAuthenticated = checkAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children;
}

export default ProtectedRoute;

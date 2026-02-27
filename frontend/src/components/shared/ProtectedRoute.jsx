import { Navigate } from "react-router-dom";
import { auth } from "../services/auth";

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const isLoggedIn = auth.isLoggedIn();
  const userRole = auth.getRole();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return <Navigate to={auth.getDashboardPath(userRole)} replace />;
  }

  return children;
};

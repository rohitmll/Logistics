import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { role, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <div>Loading...</div>;

  if (!role) return <Navigate to="/login" replace state={{ from: location }} />;

  if (!allowedRoles.includes(role))
    return <Navigate to="/unauthorized" replace />;

  return children;
};

export default ProtectedRoute;

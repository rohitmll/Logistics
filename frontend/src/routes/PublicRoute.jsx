import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PublicRoute = ({ children, redirectPath = "/search" }) => {
  const { role, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (role) return <Navigate to={redirectPath} replace />;

  return children;
};

export default PublicRoute;

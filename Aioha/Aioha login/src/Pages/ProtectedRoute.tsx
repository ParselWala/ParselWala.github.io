import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    console.error("❌ AuthContext is missing. Did you forget <AuthProvider>?");
    return <Navigate to="/login" replace />;
  }

  const { user } = authContext;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { ROUTES } from "../utils/constants";

export function ProtectedRoute({ children }) {
  const { username } = useAuth();

  if (!username) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
}

export function PublicOnlyRoute({ children }) {
  const { username } = useAuth();

  if (username) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return children;
}



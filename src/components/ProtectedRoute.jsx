
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children, allowedRoles = ["admin"] }) {
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(currentUser.role)) {
    if (currentUser.role === "admin") {
      return <Navigate to="/dashboard" replace />;
    }

    if (currentUser.role === "president") {
      return <Navigate to="/president-dashboard" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;

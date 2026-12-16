
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children, allowedRoles = ["admin"] }) {
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  // Send users who are not logged in to the login page.
  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Check whether the user's role is allowed.
  if (!allowedRoles.includes(currentUser.role)) {
    // Send each role to its correct home page.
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

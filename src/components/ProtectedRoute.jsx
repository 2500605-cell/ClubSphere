
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

<<<<<<< HEAD
function ProtectedRoute({ children, allowedRoles = ["admin"] }) {
=======
function ProtectedRoute({ children }) {
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

<<<<<<< HEAD
  // Send users who are not logged in to the login page.
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

<<<<<<< HEAD
  // Check whether the user's role is allowed.
  if (!allowedRoles.includes(currentUser.role)) {
    // Send each role to its correct home page.
    if (currentUser.role === "admin") {
      return <Navigate to="/dashboard" replace />;
    }

    if (currentUser.role === "president") {
      return <Navigate to="/president-dashboard" replace />;
    }

=======
  if (currentUser.role !== "admin") {
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;

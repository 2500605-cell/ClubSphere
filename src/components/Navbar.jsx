
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

<<<<<<< HEAD
  const role = currentUser?.role;

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>ClubSphere</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/clubs">Clubs</NavLink>
        <NavLink to="/events">Events</NavLink>
<<<<<<< HEAD
        <NavLink to="/announcements">Announcements</NavLink>
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683

        {!isAuthenticated && (
          <NavLink to="/login">Login</NavLink>
        )}

<<<<<<< HEAD
        {isAuthenticated && role === "student" && (
          <>
            <NavLink to="/student-dashboard">
              My Dashboard
            </NavLink>
            <NavLink to="/profile">
              My Profile
            </NavLink>
          </>
        )}

        {isAuthenticated && role === "president" && (
          <NavLink to="/president-dashboard">
            Society Dashboard
          </NavLink>
        )}

        {isAuthenticated && role === "admin" && (
          <>
            <NavLink to="/dashboard">
              Admin Dashboard
            </NavLink>
            <NavLink to="/manage-presidents">
              Manage Presidents
            </NavLink>
          </>
        )}

=======
        {isAuthenticated && currentUser?.role === "admin" && (
          <NavLink to="/dashboard">Dashboard</NavLink>
        )}

        {isAuthenticated && currentUser?.role === "student" && (
          <NavLink to="/student-dashboard">
            My Dashboard
          </NavLink>
        )}

>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
        {isAuthenticated && (
          <button
            type="button"
            className="nav-logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

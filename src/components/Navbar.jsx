
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const role = currentUser?.role;

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>ClubSphere</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/clubs">Societies</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/announcements">Announcements</NavLink>

        {!isAuthenticated && (
          <NavLink to="/login">Login</NavLink>
        )}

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
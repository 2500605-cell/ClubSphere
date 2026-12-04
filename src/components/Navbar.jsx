
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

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

        {!isAuthenticated && (
          <NavLink to="/login">Login</NavLink>
        )}

        {isAuthenticated && currentUser?.role === "admin" && (
          <NavLink to="/dashboard">Dashboard</NavLink>
        )}

        {isAuthenticated && currentUser?.role === "student" && (
          <NavLink to="/student-dashboard">
            My Dashboard
          </NavLink>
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

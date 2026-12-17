
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
<<<<<<< HEAD
import { mockApi } from "../services/mockApi";
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
<<<<<<< HEAD
  const [loading, setLoading] = useState(false);
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683

  const dispatch = useDispatch();
  const navigate = useNavigate();

<<<<<<< HEAD
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const cleanEmail = email.trim().toLowerCase();

    try {
      let user;

      if (role === "admin") {
        if (
          cleanEmail !== "admin@clubsphere.com" ||
          password !== "Admin@123"
        ) {
          setError("Invalid admin email or password.");
          return;
        }

        user = {
          email: cleanEmail,
          name: "Main Admin",
          role: "admin",
          assignedClubId: null,
        };
      }

      else if (role === "president") {
        const president = await mockApi.authenticatePresident(
          cleanEmail,
          password
        );

        user = {
          email: president.email,
          name: president.name || cleanEmail.split("@")[0],
          role: "president",
          assignedClubId: president.clubId,
        };
      }

      else {
        if (!cleanEmail || !password.trim()) {
          setError("Please enter your email and password.");
          return;
        }

        user = {
          email: cleanEmail,
          name: cleanEmail.split("@")[0],
          role: "student",
          assignedClubId: null,
        };
      }

      dispatch(login(user));

      if (role === "admin") {
        navigate("/dashboard");
      } else if (role === "president") {
        navigate("/president-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
=======
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (role === "admin") {
      if (
        email.trim().toLowerCase() !== "admin@clubsphere.com" ||
        password !== "Admin@123"
      ) {
        setError("Invalid admin email or password.");
        return;
      }
    }

    const user = {
      email: email.trim(),
      name: email.trim().split("@")[0],
      role: role,
    };

    dispatch(login(user));

    if (role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/");
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    }
  };

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-icon">✦</div>

        <h1>Welcome Back</h1>
        <p>Login to access your ClubSphere account.</p>

        <div className="login-role">
          <button
            type="button"
<<<<<<< HEAD
            className={role === "president" ? "role-active" : ""}
            onClick={() => {
              setRole("president");
              setError("");
            }}
          >
            President
          </button>

          <button
            type="button"
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
            className={role === "student" ? "role-active" : ""}
            onClick={() => {
              setRole("student");
              setError("");
            }}
          >
            Student
          </button>

          <button
            type="button"
            className={role === "admin" ? "role-active" : ""}
            onClick={() => {
              setRole("admin");
              setError("");
            }}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

<<<<<<< HEAD
          {error && (
            <p className="login-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : `Login as ${
                  role === "admin"
                    ? "Admin"
                    : role === "president"
                    ? "President"
                    : "Student"
                }`}
=======
          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit">
            Login as {role === "admin" ? "Admin" : "Student"}
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
          </button>
        </form>

        {role === "admin" && (
          <div className="login-note">
            <p>Demo Admin Credentials</p>
            <p>Email: admin@clubsphere.com</p>
            <p>Password: Admin@123</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Login;

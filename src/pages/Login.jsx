
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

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

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit">
            Login as {role === "admin" ? "Admin" : "Student"}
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

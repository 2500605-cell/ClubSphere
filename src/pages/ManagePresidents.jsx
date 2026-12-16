
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { mockApi } from "../services/mockApi";

function ManagePresidents() {
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const { clubs } = useSelector((state) => state.clubs);

  const [assignments, setAssignments] = useState([]);
  const [email, setEmail] = useState("");
  const [presidentPassword, setPresidentPassword] = useState("");
  const [clubId, setClubId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser?.role !== "admin") return;

    async function loadAssignments() {
      try {
        const data = await mockApi.getPresidentAssignments(currentUser);
        setAssignments(data);
      } catch (err) {
        setError(err.message || "Could not load assignments.");
      } finally {
        setLoading(false);
      }
    }

    loadAssignments();
  }, [currentUser]);

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const handleAssign = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      const result = await mockApi.assignPresident(
        {
          email: email.trim().toLowerCase(),
          password: presidentPassword,
          clubId: String(clubId),
        },
        currentUser
      );

      setAssignments((previous) => [...previous, result]);

      setEmail("");
      setPresidentPassword("");
      setClubId("");

      setMessage("Society president assigned successfully.");
    } catch (err) {
      setError(err.message || "Could not assign president.");
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm("Remove this president assignment?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await mockApi.removePresident(id, currentUser);

      setAssignments((previous) =>
        previous.filter((item) => item.id !== id)
      );

      setMessage("President assignment removed.");
    } catch (err) {
      setError(err.message || "Could not remove president.");
    }
  };

  const getClubName = (id) =>
    clubs.find((club) => String(club.id) === String(id))?.name ||
    "Unknown Society";

  return (
    <section className="presidents-page">
      <div className="profile-heading">
        <span className="admin-label">ADMIN CONTROL CENTER</span>

        <h1>Manage Society Presidents</h1>

        <p>
          Assign a president to each society and create their login
          credentials.
        </p>
      </div>

      <form className="president-form" onSubmit={handleAssign}>
        <h2>Assign a Society President</h2>

        <label>President Email</label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="president@example.com"
          required
        />

        <label>President Password</label>

        <input
          type="password"
          value={presidentPassword}
          onChange={(e) => setPresidentPassword(e.target.value)}
          placeholder="Create a password"
          minLength="6"
          required
        />

        <label>Select Society</label>

        <select
          value={clubId}
          onChange={(e) => setClubId(e.target.value)}
          required
        >
          <option value="">Choose a society</option>

          {clubs
            .filter(
              (club) =>
                !assignments.some(
                  (item) =>
                    String(item.clubId) === String(club.id)
                )
            )
            .map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
        </select>

        <button type="submit" className="btn-primary">
          Assign President
        </button>
      </form>

      {message && (
        <p className="president-success">{message}</p>
      )}

      {error && (
        <p className="announcement-error">{error}</p>
      )}

      <div className="president-list">
        <h2>Current President Assignments</h2>

        {loading ? (
          <p>Loading assignments...</p>
        ) : assignments.length === 0 ? (
          <p>No presidents assigned yet.</p>
        ) : (
          assignments.map((item) => (
            <article className="president-card" key={item.id}>
              <div>
                <h3>{getClubName(item.clubId)}</h3>
                <p>{item.email}</p>
                <small>President account assigned</small>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(item.id)}
              >
                Remove
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default ManagePresidents;

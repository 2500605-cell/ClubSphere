
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate, Link } from "react-router-dom";
import { mockApi } from "../services/mockApi";

function PresidentDashboard() {
  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const { clubs } = useSelector((state) => state.clubs);

  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser || currentUser.role !== "president") {
      setLoading(false);
      return;
    }

    let active = true;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const assignments = await mockApi.getPresidentAssignments(
          currentUser
        );

        if (!active) return;

        const mine = assignments.find(
          (item) =>
            item.email?.toLowerCase() ===
            currentUser.email?.toLowerCase()
        );

        if (!mine) {
          setError("No society has been assigned to your account.");
        } else {
          setAssignment(mine);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load your dashboard.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, [currentUser]);

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== "president") {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <section className="presidents-page">
        <h2>Loading your society dashboard...</h2>
      </section>
    );
  }

  if (error || !assignment) {
    return (
      <section className="presidents-page">
        <h1>Society Dashboard</h1>
        <p className="announcement-error">
          {error || "No society assignment found."}
        </p>
      </section>
    );
  }

  const assignedClub = clubs.find(
    (club) => String(club.id) === String(assignment.clubId)
  );

  return (
    <section className="presidents-page">
      <div className="profile-heading">
        <span className="admin-label">PRESIDENT PORTAL</span>
        <h1>Welcome, {currentUser.name || "President"}!</h1>
        <p>
          Manage your assigned society and keep its members informed.
        </p>
      </div>

      <article className="president-card">
        <span className="admin-label">YOUR ASSIGNED SOCIETY</span>
        <h2>{assignedClub?.name || "Your Assigned Society"}</h2>
        <p>{currentUser.email}</p>
      </article>

      <div className="president-dashboard-actions">
        <Link
          to={`/societies/${assignment.clubId}`}
          className="btn-primary"
        >
          View My Society
        </Link>

        <Link
          to={`/announcements?clubId=${assignment.clubId}`}
          className="btn-primary"
        >
          Manage My Announcements
        </Link>
      </div>

      <div className="president-dashboard-note">
        <h3>Your Permissions</h3>
        <ul>
          <li>Manage announcements for your assigned society.</li>
          <li>View your society information and events.</li>
          <li>You cannot manage another society.</li>
          <li>You cannot access Admin-only pages.</li>
        </ul>
      </div>
    </section>
  );
}

export default PresidentDashboard;

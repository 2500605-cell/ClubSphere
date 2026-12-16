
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

  const isPresident =
    isAuthenticated && currentUser?.role === "president";

  useEffect(() => {
    if (!isPresident) return;

    async function loadPresidentSociety() {
      try {
        const assignments = await mockApi.getPresidentAssignments();

        const myAssignment = assignments.find(
          (item) =>
            item.email?.toLowerCase() ===
            currentUser.email?.toLowerCase()
        );

        if (!myAssignment) {
          setError("No society has been assigned to your account.");
          return;
        }

        setAssignment(myAssignment);
      } catch (err) {
        setError(err.message || "Could not load your society.");
      } finally {
        setLoading(false);
      }
    }

    loadPresidentSociety();
  }, [isPresident, currentUser?.email]);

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

  const societyId = assignment.clubId;

  return (
    <section className="presidents-page">
      <div className="profile-heading">
        <span className="admin-label">SOCIETY PRESIDENT</span>
        <h1>Welcome, {currentUser.name || "President"}!</h1>
        <p>
          Manage your assigned society and keep its members informed.
        </p>
      </div>

      <article className="president-card">
        <div>
          <h2>{assignedClub?.name || "Your Assigned Society"}</h2>
          <p>{currentUser.email}</p>
          <p>
            Society ID: {societyId}
          </p>
        </div>
      </article>

      <div className="president-dashboard-actions">
        <Link
          to={`/societies/${societyId}`}
          className="btn-primary"
        >
          View My Society
        </Link>

        <Link
          to={`/announcements?clubId=${societyId}`}
          className="btn-primary"
        >
          Manage My Announcements
        </Link>
      </div>

      <div className="president-dashboard-note">
        <h3>Your permissions</h3>
        <ul>
          <li>Manage announcements for your assigned society.</li>
          <li>View your society's information and events.</li>
          <li>You cannot manage another society.</li>
          <li>You cannot access the main admin dashboard.</li>
        </ul>
      </div>
    </section>
  );
}

export default PresidentDashboard;

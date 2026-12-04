
import { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchClubs } from "../features/clubs/clubsSlice";
import { fetchEvents } from "../features/events/eventsSlice";

function StudentDashboard() {
  const dispatch = useDispatch();

  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const clubs = useSelector((state) => state.clubs.clubs);
  const events = useSelector((state) => state.events.events);
  const clubsLoaded = useSelector(
  (state) => state.clubs.hasLoaded
);

const eventsLoaded = useSelector(
  (state) => state.events.hasLoaded
);
  const registrations = useSelector(
    (state) => state.registrations.registrations
  );

 useEffect(() => {
  if (!clubsLoaded) {
    dispatch(fetchClubs());
  }

  if (!eventsLoaded) {
    dispatch(fetchEvents());
  }
}, [dispatch, clubsLoaded, eventsLoaded]);
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser?.role !== "student") {
    return <Navigate to="/dashboard" replace />;
  }

  const today = new Date().toISOString().split("T")[0];

  const upcomingEvents = events.filter(
    (event) => event.date >= today
  );

 const registeredEvents = registrations
  .filter(
    (registration) =>
      registration.studentEmail === currentUser?.email
  )
  .map((registration) =>
    events.find((event) => event.id === registration.eventId)
  )
  .filter(Boolean);

  const studentName = currentUser.name
    ? currentUser.name.charAt(0).toUpperCase() +
      currentUser.name.slice(1)
    : "Student";

  return (
    <section className="student-dashboard">
      <div className="student-welcome">
        <div>
          <span className="admin-label">STUDENT PORTAL</span>
          <h1>Welcome, {studentName}! ✨</h1>
          <p>
            Your campus journey starts here. Explore societies,
            discover events, and make new connections.
          </p>
          <span className="student-email">
            {currentUser.email}
          </span>
        </div>

        <div className="student-welcome-icon">🎓</div>
      </div>

      <div className="student-stats">
        <div className="student-stat-card">
          <span>🏛️</span>
          <h2>{clubs.length}</h2>
          <p>Available Societies</p>
        </div>

        <div className="student-stat-card">
          <span>🎉</span>
          <h2>{upcomingEvents.length}</h2>
          <p>Upcoming Events</p>
        </div>

        <div className="student-stat-card">
          <span>🎟️</span>
          <h2>{registeredEvents.length}</h2>
          <p>My Registrations</p>
        </div>
      </div>

      <div className="student-quick-links">
        <Link to="/clubs" className="student-quick-card">
          <span>🏛️</span>
          <div>
            <h3>Explore Societies</h3>
            <p>Find a community that matches your interests.</p>
          </div>
          <strong>→</strong>
        </Link>

        <Link to="/events" className="student-quick-card">
          <span>🎉</span>
          <div>
            <h3>Browse Events</h3>
            <p>Discover exciting activities around campus.</p>
          </div>
          <strong>→</strong>
        </Link>
      </div>

      <div className="student-section">
        <div className="student-section-heading">
          <div>
            <h2>Upcoming Campus Events</h2>
            <p>See what's happening around your campus.</p>
          </div>
          <Link to="/events">View All →</Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <p className="student-empty">
            No upcoming events available right now.
          </p>
        ) : (
          <div className="student-event-list">
            {upcomingEvents.slice(0, 3).map((event) => (
              <div className="student-event-item" key={event.id}>
                <span className="student-event-icon">
                  {event.icon || "✦"}
                </span>
                <div>
                  <h3>{event.title}</h3>
                  <p>
                    {event.date} · {event.time} · {event.location}
                  </p>
                </div>
                <span className="student-event-tag">
                  {event.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="student-section">
        <div className="student-section-heading">
          <div>
            <h2>My Registered Events</h2>
            <p>Keep track of the events you've joined.</p>
          </div>
          <Link to="/events">Explore Events →</Link>
        </div>

        {registeredEvents.length === 0 ? (
          <p className="student-empty">
            You haven't registered for any events yet.
            Explore campus events to get started!
          </p>
        ) : (
          <div className="student-event-list">
            {registeredEvents.map((event) => (
              <div className="student-event-item" key={event.id}>
                <span className="student-event-icon">
                  {event.icon || "✦"}
                </span>
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.date} · {event.location}</p>
                </div>
                <span className="student-event-tag">
                  Registered
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default StudentDashboard;

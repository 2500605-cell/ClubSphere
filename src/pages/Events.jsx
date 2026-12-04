
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchEvents } from "../features/events/eventsSlice";
import {
  addRegistration,
  cancelRegistration,
} from "../features/registrations/registrationsSlice";

function Events() {
  const dispatch = useDispatch();

  const { events, loading, error } = useSelector(
    (state) => state.events
  );
  const hasLoaded = useSelector(
  (state) => state.events.hasLoaded
);

  const { registrations } = useSelector(
    (state) => state.registrations
  );

  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

 useEffect(() => {
  if (!hasLoaded) {
    dispatch(fetchEvents());
  }
}, [dispatch, hasLoaded]);

  const isStudent =
    isAuthenticated && currentUser?.role === "student";

  const categories = [
    "All",
    ...new Set(events.map((event) => event.category)),
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  const getRegistration = (eventId) => {
    return registrations.find(
      (registration) =>
        registration.eventId === eventId &&
        registration.studentEmail === currentUser?.email
    );
  };

  const handleRegister = (event) => {
    dispatch(
      addRegistration({
        id: Date.now(),
        eventId: event.id,
        studentEmail: currentUser.email,
      })
    );
  };

  const handleCancel = (registrationId) => {
    dispatch(cancelRegistration(registrationId));
  };

  return (
    <section className="events-page">
      <div className="events-heading">
        <span className="admin-label">CAMPUS EXPERIENCES</span>
        <h1>Campus Events</h1>
        <p>
          Discover exciting activities, connect with students,
          and make your university experience memorable.
        </p>
      </div>

      <div className="events-controls">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <p className="events-message">Loading events...</p>
      )}

      {error && (
        <div className="events-message">
          <p>{error}</p>
          <button onClick={() => dispatch(fetchEvents())}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <p className="events-message">
          No events found. Try another search or category.
        </p>
      )}

      <div className="events-grid">
        {filteredEvents.map((event) => {
          const registration = getRegistration(event.id);

          return (
            <article className="event-card" key={event.id}>
              <div className="event-card-top">
                <span className="event-icon">
                  {event.icon || "✦"}
                </span>
                <span className="event-category">
                  {event.category}
                </span>
              </div>

              <h2>{event.title}</h2>

              <p className="event-description">
                {event.description}
              </p>

              <div className="event-details">
                <p>📅 {event.date}</p>
                <p>🕒 {event.time}</p>
                <p>📍 {event.location}</p>
                <p>🎟️ {event.seats} Seats</p>
              </div>

              {isStudent && (
                registration ? (
                  <button
                    className="event-cancel-btn"
                    onClick={() => handleCancel(registration.id)}
                  >
                    Cancel Registration
                  </button>
                ) : (
                  <button
                    className="event-register-btn"
                    onClick={() => handleRegister(event)}
                  >
                    Register Now
                  </button>
                )
              )}

              {!isAuthenticated && (
                <Link to="/login" className="event-login-link">
                  Login to Register
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Events;

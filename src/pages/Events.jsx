
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchEvents } from "../features/events/eventsSlice";

import {
  fetchRegistrations,
  createRegistrationAsync,
  deleteRegistrationAsync,
} from "../features/registrations/registrationsSlice";

const getErrorMessage = (error) => {
  if (typeof error === "string") return error;
  if (error?.message) return error.message;
  return "Something went wrong. Please try again.";
};

// Convert both "10:00 AM" and "10:00" into minutes
const getTimeInMinutes = (time) => {
  if (!time) return null;

  const value = time.trim().toUpperCase();
  const match = value.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);

  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3];

  if (minutes > 59 || hours > 23) return null;

  if (period) {
    if (hours < 1 || hours > 12) return null;
    if (period === "AM" && hours === 12) hours = 0;
    if (period === "PM" && hours !== 12) hours += 12;
  }

  return hours * 60 + minutes;
};

function Events() {
  const dispatch = useDispatch();

  const { events, loading, error, hasLoaded } = useSelector(
    (state) => state.events
  );

  const { registrations } = useSelector(
    (state) => state.registrations
  );

  const { currentUser, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(fetchEvents());
    }

    dispatch(fetchRegistrations());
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

  const hasTimeConflict = (event) => {
    const newEventTime = getTimeInMinutes(event.time);

    if (newEventTime === null) return false;

    return registrations.some((registration) => {
      if (registration.studentEmail !== currentUser?.email) {
        return false;
      }

      if (registration.eventId === event.id) {
        return false;
      }

      const registeredEvent = events.find(
        (item) => item.id === registration.eventId
      );

      if (!registeredEvent) return false;

      return (
        registeredEvent.date === event.date &&
        getTimeInMinutes(registeredEvent.time) === newEventTime
      );
    });
  };

  const handleRegister = async (event) => {
    setMessage("");

    if (hasTimeConflict(event)) {
      setMessage(
        `Registration blocked! "${event.title}" has the same date and start time as another event you have registered for.`
      );
      return;
    }

    try {
      await dispatch(
        createRegistrationAsync({
          id: Date.now(),
          eventId: event.id,
          studentEmail: currentUser.email,
        })
      ).unwrap();

      setMessage(`Successfully registered for ${event.title}!`);
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  const handleCancel = async (registrationId) => {
    setMessage("");

    try {
      await dispatch(deleteRegistrationAsync(registrationId)).unwrap();
      setMessage("Registration cancelled successfully!");
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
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

      {message && (
        <p className="events-message" role="alert">
          {message}
        </p>
      )}

      {loading && (
        <p className="events-message">Loading events...</p>
      )}

      {error && (
        <div className="events-message">
          <p>{getErrorMessage(error)}</p>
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

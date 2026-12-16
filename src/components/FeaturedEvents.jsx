
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../features/events/eventsSlice";
import {
  addRegistration,
  cancelRegistration,
} from "../features/registrations/registrationsSlice";

function FeaturedEvents() {
  const dispatch = useDispatch();

  const { events, loading, error } = useSelector(
    (state) => state.events
  );

  const registrations = useSelector(
    (state) => state.registrations.registrations
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const categories = [
    "All",
    ...new Set(events.map((event) => event.category)),
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleRegistration = (event) => {
    const existing = registrations.find(
      (registration) => registration.eventId === event.id
    );

    if (existing) {
      dispatch(cancelRegistration(existing.id));
    } else {
      dispatch(
        addRegistration({
          id: event.id,
          eventId: event.id,
          studentId: 1,
        })
      );
    }
  };

  return (
    <section className="events-section" id="upcoming-events">

      <div className="events-heading">
        <div>
          <span className="section-label">
            WHAT'S HAPPENING ON CAMPUS?
          </span>

          <h2>
            Upcoming <span className="gradient-text">Events</span>
          </h2>

          <p>
            Find exciting activities and reserve your place.
          </p>
        </div>
      </div>

      <div className="event-search">
        <span>⌕</span>

        <input
          type="text"
          placeholder="Search upcoming events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="event-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item
                ? "category-btn selected"
                : "category-btn"
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && (
        <div className="club-message">
          <div className="loader"></div>
          <p>Loading campus events...</p>
        </div>
      )}

      {!loading && error && (
        <div className="club-message error-message">
          <p>{error}</p>

          <button
            className="btn-primary"
            onClick={() => dispatch(fetchEvents())}
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="events-grid">
          {filteredEvents.map((event) => {
            const isRegistered = registrations.some(
              (registration) => registration.eventId === event.id
            );

            return (
              <article className="event-card" key={event.id}>

                <div className="event-banner">
                  <span className="event-emoji">{event.icon}</span>
                  <span className="event-category">
                    {event.category}
                  </span>
                </div>

                <div className="event-content">
                  <h3>{event.title}</h3>

                  <p className="event-description">
                    {event.description}
                  </p>

                  <div className="event-detail">
                    <span>📅</span>
                    {new Date(
                      `${event.date}T00:00:00`
                    ).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>

                  <div className="event-detail">
                    <span>◷</span>
                    {event.time}
                  </div>

                  <div className="event-detail">
                    <span>⌖</span>
                    {event.location}
                  </div>

                  <div className="event-footer">
                    <span>{event.seats} seats available</span>

                    <button
                      className={
                        isRegistered
                          ? "register-btn registered"
                          : "register-btn"
                      }
                      onClick={() => handleRegistration(event)}
                    >
                      {isRegistered
                        ? "✓ Registered"
                        : "Register Now"}
                    </button>
                  </div>
                </div>

              </article>
            );
          })}
        </div>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <div className="club-message">
          No events found. Try another search.
        </div>
      )}

    </section>
  );
}

export default FeaturedEvents;

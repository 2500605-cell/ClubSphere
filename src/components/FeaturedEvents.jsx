
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../features/events/eventsSlice";
import {
  addRegistration,
  cancelRegistration,
} from "../features/registrations/registrationsSlice";

function FeaturedEvents() {
  const dispatch = useDispatch();

  const { events = [], loading, error } = useSelector(
    (state) => state.events
  );

  const registrations = useSelector(
    (state) => state.registrations.registrations || []
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const categories = [
    "All",
    ...new Set(events.map((event) => event.category).filter(Boolean)),
  ];

  const filteredEvents = events.filter((event) => {
    const title = (event.title || "").toLowerCase();
    const description = (event.description || "").toLowerCase();
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      title.includes(searchTerm) ||
      description.includes(searchTerm);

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

  const formatDate = (date) => {
    if (!date) return "Date to be announced";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="events-section" id="upcoming-events">
      <div className="events-heading">
        <div>
          <span className="section-label">
            CAMPUS LIFE
          </span>

          <h2>
            Discover Campus <span className="gradient-text">Events</span>
          </h2>

          <p>
            Explore upcoming activities, meet new people, and be part
            of the university experience.
          </p>
        </div>

        <div className="events-heading-count">
          <strong>{filteredEvents.length}</strong>
          <span>Events to explore</span>
        </div>
      </div>

      <div className="events-toolbar">
        <div className="event-search">
          <span className="search-symbol">⌕</span>
          <input
            type="text"
            placeholder="Search events by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="event-filters">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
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

            const eventImage =
              event.image ||
              event.imageUrl ||
              event.imageData ||
              event.bannerImage;

            return (
              <article className="event-card" key={event.id}>
                <div className="event-banner">
                  {eventImage ? (
                    <img
                      src={eventImage}
                      alt={event.title || "Campus event"}
                      className="event-cover-image"
                    />
                  ) : (
                    <div className="event-image-placeholder">
                      <span>EVENT</span>
                    </div>
                  )}

                  {event.category && (
                    <span className="event-category">
                      {event.category}
                    </span>
                  )}
                </div>

                <div className="event-content">
                  <h3>{event.title}</h3>

                  <p className="event-description">
                    {event.description || "More event details coming soon."}
                  </p>

                  <div className="event-information">
                    <div className="event-detail">
                      <span className="event-detail-label">DATE</span>
                      <span>{formatDate(event.date)}</span>
                    </div>

                    <div className="event-detail">
                      <span className="event-detail-label">TIME</span>
                      <span>{event.time || "To be announced"}</span>
                    </div>

                    <div className="event-detail">
                      <span className="event-detail-label">LOCATION</span>
                      <span>{event.location || "To be announced"}</span>
                    </div>
                  </div>

                  <div className="event-footer">
                    <span className="event-seats">
                      {event.seats != null
                        ? `${event.seats} seats available`
                        : "Join this event"}
                    </span>

                    <button
                      type="button"
                      className={
                        isRegistered
                          ? "register-btn registered"
                          : "register-btn"
                      }
                      onClick={() => handleRegistration(event)}
                    >
                      {isRegistered ? "Registered" : "Register Now"}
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
          <h3>No events found</h3>
          <p>Try a different search term or category.</p>
        </div>
      )}
    </section>
  );
}

export default FeaturedEvents;

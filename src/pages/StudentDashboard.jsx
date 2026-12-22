import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchClubs } from "../features/clubs/clubsSlice";
import { fetchEvents } from "../features/events/eventsSlice";
import { mockApi } from "../services/mockApi";
import societyFallbackImage from "../assets/hero.png";

const societyImages = {
  Technology:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
  Arts:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200",
  Sports:
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200",
  Education:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200",
  Literature:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200",
};

function SocietyDetails() {
  const { clubId } = useParams();
  const dispatch = useDispatch();

  const { clubs, loading, hasLoaded } = useSelector(
    (state) => state.clubs
  );

  const { events } = useSelector((state) => state.events);

  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(fetchClubs());
    }

    dispatch(fetchEvents());

    async function loadAnnouncements() {
      try {
        // Load all announcements so this public society page
        // can display its own updates regardless of the viewer's role.
        const data = await mockApi.getAnnouncements();
        setAnnouncements(data);
      } catch (error) {
        console.error("Could not load society announcements:", error);
      }
    }

    loadAnnouncements();
  }, [dispatch, hasLoaded]);

  const club = clubs.find(
    (item) => String(item.id) === String(clubId)
  );

  const societyEvents = events.filter(
    (event) => String(event.clubId) === String(clubId)
  );

  const societyAnnouncements = announcements.filter(
    (announcement) =>
      String(announcement.clubId) === String(clubId)
  );

  function formatDate(dateValue) {
    if (!dateValue) return "Date unavailable";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return dateValue;
    }

    return date.toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  if (loading || !hasLoaded) {
    return <p className="society-message">Loading society...</p>;
  }

  if (!club) {
    return (
      <section className="society-message">
        <h2>Society not found</h2>
        <p>This society may have been removed or does not exist.</p>
        <Link to="/clubs" className="btn-primary">
          Back to Societies
        </Link>
      </section>
    );
  }

  const image =
    club.image ||
    societyImages[club.category] ||
    societyFallbackImage;

  return (
    <section className="society-details-page">
      <Link to="/clubs" className="society-back-link">
        ← Back to Societies
      </Link>

      <div className="society-hero">
        <img
          src={image}
          alt={`${club.name} society cover`}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = societyFallbackImage;
          }}
        />

        <div className="society-hero-overlay">
          <span className="club-category">{club.category}</span>
          <h1>{club.name}</h1>
          <p>{club.description}</p>

          <div className="society-hero-stats">
            <span>👥 {club.members || 0} Members</span>
            <span>✦ Active Society</span>
          </div>
        </div>
      </div>

      <div className="society-details-grid">
        <div className="society-info-panel">
          <span className="admin-label">ABOUT THE SOCIETY</span>
          <h2>Welcome to {club.name}</h2>
          <p>{club.description}</p>
          <p>
            Join this campus community to meet students, participate
            in activities, develop your skills and take part in
            exciting university events.
          </p>
        </div>

        <div className="society-info-panel">
          <span className="admin-label">SOCIETY INFORMATION</span>
          <h2>At a Glance</h2>
          <p><strong>Category:</strong> {club.category}</p>
          <p><strong>Members:</strong> {club.members || 0}</p>
          <p><strong>Status:</strong> Active</p>
        </div>
      </div>

      {/* SOCIETY EVENTS */}
      <div className="society-events-section">
        <div className="featured-heading">
          <div>
            <span className="admin-label">WHAT'S HAPPENING</span>
            <h2>Society Events</h2>
          </div>

          <Link to="/events" className="view-all">
            All Events →
          </Link>
        </div>

        {societyEvents.length === 0 ? (
          <p className="society-message">
            No events have been added by this society yet.
          </p>
        ) : (
          <div className="events-grid">
            {societyEvents.map((event) => {
              const relatedAnnouncements = societyAnnouncements.filter(
                (announcement) =>
                  String(announcement.eventId) === String(event.id)
              );

              return (
                <article
                  className="event-card"
                  key={event.id}
                  id={`society-event-${event.id}`}
                >
                  {event.image ? (
                    <img
                      className="event-card-image"
                      src={event.image}
                      alt={event.title}
                    />
                  ) : (
                    <div className="event-banner">
                      <span className="event-emoji">
                        {event.icon || "EVENT"}
                      </span>
                    </div>
                  )}

                  <div className="event-content">
                    <h3>{event.title}</h3>

                    <p className="event-description">
                      {event.description}
                    </p>

                    <p className="event-detail">
                      📅 {event.date || "Date to be announced"}
                    </p>

                    <p className="event-detail">
                      📍 {event.location || "Location to be announced"}
                    </p>

                    {relatedAnnouncements.length > 0 && (
                      <div className="event-related-announcements">
                        <span>RELATED ANNOUNCEMENTS</span>

                        {relatedAnnouncements.map((announcement) => (
                          <a
                            key={announcement.id}
                            href={`#society-announcement-${announcement.id}`}
                          >
                            {announcement.title} →
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* SOCIETY ANNOUNCEMENTS */}
      <div className="society-announcements-section">
        <div className="featured-heading">
          <div>
            <span className="admin-label">STAY CONNECTED</span>
            <h2>Society Announcements</h2>
            <p>
              The latest notices and updates from {club.name}.
            </p>
          </div>

          <Link
            to={`/announcements?clubId=${club.id}`}
            className="view-all"
          >
            All Announcements →
          </Link>
        </div>

        {societyAnnouncements.length === 0 ? (
          <div className="society-announcements-empty">
            <h3>No announcements yet</h3>
            <p>
              New society updates will appear here when they are published.
            </p>
          </div>
        ) : (
          <div className="society-announcements-list">
            {societyAnnouncements.map((announcement) => {
              const linkedEvent = societyEvents.find(
                (event) =>
                  String(event.id) === String(announcement.eventId)
              );

              return (
                <article
                  className="society-announcement-card"
                  key={announcement.id}
                  id={`society-announcement-${announcement.id}`}
                >
                  <div className="society-announcement-top">
                    <span className="announcement-society-tag">
                      {club.name}
                    </span>

                    <span className="announcement-date">
                      {formatDate(announcement.createdAt)}
                    </span>
                  </div>

                  <h3>{announcement.title}</h3>

                  <p>{announcement.message}</p>

                  {linkedEvent && (
                    <div className="society-announcement-event">
                      <span>CONNECTED EVENT</span>
                      <strong>{linkedEvent.title}</strong>

                      <small>
                        {linkedEvent.date || "Date to be announced"}
                        {linkedEvent.location
                          ? ` · ${linkedEvent.location}`
                          : ""}
                      </small>

                      <a href={`#society-event-${linkedEvent.id}`}>
                        Go to event →
                      </a>
                    </div>
                  )}

                  <div className="society-announcement-author">
                    Published by {announcement.author || "Society Team"}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <Link
          to={`/announcements?clubId=${club.id}`}
          className="btn-primary society-all-announcements"
        >
          View All Announcements
        </Link>
      </div>
    </section>
  );
}

export default SocietyDetails;
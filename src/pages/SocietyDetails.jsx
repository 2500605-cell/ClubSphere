
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchClubs } from "../features/clubs/clubsSlice";
import { canManageSociety, isAdmin, isPresident } from "../utils/permissions";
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
  const currentUser = useSelector((state) => state.auth.currentUser);

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(fetchClubs());
    }
  }, [dispatch, hasLoaded]);

  const club = clubs.find(
    (item) => String(item.id) === String(clubId)
  );

  const societyEvents = events.filter(
    (event) => String(event.clubId) === String(clubId)
  );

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

  const canManage = canManageSociety(currentUser, club.id);
  const image =
    club.image ||
    societyImages[club.category] ||
    societyFallbackImage;

  let accessMessage = "You can view this society's information.";

  if (isAdmin(currentUser)) {
    accessMessage = "Administrator access: You can manage all societies.";
  } else if (isPresident(currentUser) && canManage) {
    accessMessage = "President access: You can manage your assigned society.";
  } else if (isPresident(currentUser)) {
    accessMessage = "You can view this society, but it is not assigned to you.";
  }

  return (
    <section className="society-details-page">
      <Link to="/clubs" className="society-back-link">
        ← Back to Societies
      </Link>

      <div className="society-access-notice">
        <strong>Society Access</strong>
        <p>{accessMessage}</p>
      </div>

      {canManage && (
        <div className="society-management-notice">
          <strong>Management permission available</strong>
          <p>
            You have permission to manage this society.
            Management actions are available in the relevant admin pages.
          </p>
        </div>
      )}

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
            {societyEvents.map((event) => (
              <article className="event-card" key={event.id}>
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
                  <p className="event-detail">📅 {event.date}</p>
                  <p className="event-detail">📍 {event.location}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="society-announcement-preview">
        <span className="admin-label">STAY CONNECTED</span>
        <h2>Society Announcements</h2>
        <p>
          Find the latest updates, notices and important information
          from this society.
        </p>
        <Link
          to={`/announcements?clubId=${club.id}`}
          className="btn-primary"
        >
          View Announcements
        </Link>
      </div>
    </section>
  );
}

export default SocietyDetails;

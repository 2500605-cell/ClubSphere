import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../features/events/eventsSlice";
import { mockApi } from "../services/mockApi";
import {
  canManageSociety,
  canManageAnnouncement,
} from "../utils/permissions";

function Announcements() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.auth);
  const { clubs } = useSelector((state) => state.clubs);
  const { events } = useSelector((state) => state.events);

  const [searchParams] = useSearchParams();

  const role = currentUser?.role;
  const isAdmin = role === "admin";
  const isPresident = role === "president";
  const canCreateAnnouncements = isAdmin || isPresident;

  const assignedClubId = String(currentUser?.assignedClubId || "");

  const [announcements, setAnnouncements] = useState([]);
  const [selectedClub, setSelectedClub] = useState(
    searchParams.get("clubId") || ""
  );
  const [selectedEventId, setSelectedEventId] = useState("");
  const [searchText, setSearchText] = useState("");

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const visibleClubs = isPresident
    ? clubs.filter((club) => String(club.id) === assignedClubId)
    : clubs;

  const societyEvents = events.filter(
    (event) => String(event.clubId) === String(selectedClub)
  );

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  // Automatically select the president's assigned society.
  useEffect(() => {
    if (isPresident && assignedClubId) {
      setSelectedClub(assignedClubId);
    }
  }, [isPresident, assignedClubId]);

  async function loadAnnouncements() {
    try {
      setError("");

      const data = await mockApi.getAnnouncements(currentUser);
      setAnnouncements(data);
    } catch (err) {
      setError(err.message || "Could not load announcements.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (currentUser) {
      loadAnnouncements();
    }
  }, [currentUser]);

  function resetForm() {
    setTitle("");
    setMessage("");
    setSelectedEventId("");
    setEditingId(null);

    if (isPresident) {
      setSelectedClub(assignedClubId);
    }

    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!selectedClub || !title.trim() || !message.trim()) {
      setError("Please complete all announcement fields.");
      return;
    }

    if (!canManageSociety(currentUser, selectedClub)) {
      setError("You are not allowed to manage this society.");
      return;
    }

    // Only allow an event belonging to the selected society.
    if (
      selectedEventId &&
      !societyEvents.some(
        (event) => String(event.id) === String(selectedEventId)
      )
    ) {
      setError("Please select a valid event for this society.");
      return;
    }

    setSaving(true);

    try {
      if (editingId !== null) {
        const existing = announcements.find(
          (item) => String(item.id) === String(editingId)
        );

        if (
          !existing ||
          !canManageAnnouncement(currentUser, existing)
        ) {
          setError("You cannot edit this announcement.");
          return;
        }

        await mockApi.updateAnnouncement(
          {
            id: editingId,
            title: title.trim(),
            message: message.trim(),
            eventId: selectedEventId || "",
          },
          currentUser
        );

        setSuccess("Announcement updated successfully.");
      } else {
        await mockApi.createAnnouncement(
          {
            title: title.trim(),
            message: message.trim(),
            clubId: selectedClub,
            eventId: selectedEventId || "",
            author: currentUser?.name || currentUser?.email,
          },
          currentUser
        );

        setSuccess("Announcement published successfully.");
      }

      resetForm();
      await loadAnnouncements();
    } catch (err) {
      setError(err.message || "Could not save the announcement.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(item) {
    if (!canManageAnnouncement(currentUser, item)) {
      setError("You cannot edit this society's announcement.");
      return;
    }

    setEditingId(item.id);
    setSelectedClub(String(item.clubId));
    setSelectedEventId(item.eventId ? String(item.eventId) : "");
    setTitle(item.title || "");
    setMessage(item.message || "");
    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDelete(item) {
    if (!canManageAnnouncement(currentUser, item)) {
      setError("You cannot delete this announcement.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await mockApi.deleteAnnouncement(item.id, currentUser);

      if (String(editingId) === String(item.id)) {
        resetForm();
      }

      setSuccess("Announcement deleted successfully.");
      await loadAnnouncements();
    } catch (err) {
      setError(err.message || "Could not delete the announcement.");
    }
  }

  function formatDate(dateValue) {
    if (!dateValue) return "Date unavailable";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  const visibleAnnouncements = announcements.filter((item) => {
    const matchesSociety =
      !selectedClub ||
      String(item.clubId) === String(selectedClub);

    const search = searchText.trim().toLowerCase();

    const matchesSearch =
      !search ||
      item.title?.toLowerCase().includes(search) ||
      item.message?.toLowerCase().includes(search) ||
      item.author?.toLowerCase().includes(search);

    return matchesSociety && matchesSearch;
  });

  const selectedClubName =
    clubs.find(
      (club) => String(club.id) === String(selectedClub)
    )?.name || "All societies";

  return (
    <div className="announcements-page">
      <div className="announcements-hero">
        <div>
          <span className="announcement-eyebrow">
            CLUBSPHERE COMMUNITY
          </span>

          <h1>Society Announcements</h1>

          <p>
            Important updates, society news, events and messages
            from your university communities.
          </p>
        </div>

        <div className="announcement-hero-icon">
          <span>✦</span>
        </div>
      </div>

      <div className="announcement-stats">
        <div className="announcement-stat-card">
          <span className="announcement-stat-icon">▤</span>
          <div>
            <strong>{announcements.length}</strong>
            <span>Total announcements</span>
          </div>
        </div>

        <div className="announcement-stat-card">
          <span className="announcement-stat-icon">◎</span>
          <div>
            <strong>
              {isPresident ? visibleClubs.length : clubs.length}
            </strong>
            <span>Societies available</span>
          </div>
        </div>

        <div className="announcement-stat-card">
          <span className="announcement-stat-icon">✎</span>
          <div>
            <strong>
              {canCreateAnnouncements ? "Enabled" : "View only"}
            </strong>
            <span>Your announcement access</span>
          </div>
        </div>
      </div>

      {canCreateAnnouncements && (
        <section className="announcement-management">
          <div className="announcement-section-heading">
            <div>
              <span className="announcement-eyebrow">
                MANAGEMENT
              </span>

              <h2>
                {editingId !== null
                  ? "Edit announcement"
                  : "Create a new announcement"}
              </h2>

              <p>
                Share important information with society members.
              </p>
            </div>
          </div>

          <form
            className="announcement-form"
            onSubmit={handleSubmit}
          >
            <label htmlFor="announcement-society">
              Select society
            </label>

            <select
              id="announcement-society"
              value={selectedClub}
              onChange={(e) => {
                setSelectedClub(e.target.value);
                setSelectedEventId("");
              }}
              required
              disabled={isPresident || editingId !== null}
            >
              <option value="">Choose a society</option>

              {visibleClubs.map((club) => (
                <option key={club.id} value={club.id}>
                  {club.name}
                </option>
              ))}
            </select>

            <label htmlFor="announcement-title">
              Announcement title
            </label>

            <input
              id="announcement-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Example: Annual Society Meeting"
              maxLength={100}
              required
            />

            <div className="announcement-character-count">
              {title.length}/100 characters
            </div>

            <label htmlFor="announcement-message">
              Announcement message
            </label>

            <textarea
              id="announcement-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write the details of your announcement here..."
              rows={5}
              maxLength={1500}
              required
            />

            <div className="announcement-character-count">
              {message.length}/1500 characters
            </div>

            <label htmlFor="announcement-event">
              Related event (optional)
            </label>

            <select
              id="announcement-event"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              disabled={!selectedClub || societyEvents.length === 0}
            >
              <option value="">No related event</option>

              {societyEvents.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title}
                  {event.date ? ` · ${event.date}` : ""}
                </option>
              ))}
            </select>

            <p className="announcement-event-help">
              Choose an event from this society to display it with
              your announcement.
              {!selectedClub
                ? " Select a society first."
                : societyEvents.length === 0
                ? " This society has no events available yet."
                : ""}
            </p>

            <div className="announcement-form-actions">
              <button
                type="submit"
                disabled={saving}
                className="announcement-publish-btn"
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                  ? "Save Changes"
                  : "Publish Announcement"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="announcement-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel Editing
                </button>
              )}
            </div>
          </form>
        </section>
      )}

      {error && (
        <div className="announcement-feedback announcement-feedback-error">
          {error}
        </div>
      )}

      {success && (
        <div className="announcement-feedback announcement-feedback-success">
          {success}
        </div>
      )}

      <section className="announcement-feed">
        <div className="announcement-feed-heading">
          <div>
            <span className="announcement-eyebrow">
              COMMUNITY UPDATES
            </span>

            <h2>Latest announcements</h2>

            <p>
              Showing updates for {selectedClubName}.
            </p>
          </div>

          <span className="announcement-results-count">
            {visibleAnnouncements.length}{" "}
            {visibleAnnouncements.length === 1
              ? "announcement"
              : "announcements"}
          </span>
        </div>

        <div className="announcement-toolbar">
          {!isPresident && (
            <select
              value={selectedClub}
              onChange={(e) => setSelectedClub(e.target.value)}
              aria-label="Filter announcements by society"
            >
              <option value="">All societies</option>

              {clubs.map((club) => (
                <option key={club.id} value={club.id}>
                  {club.name}
                </option>
              ))}
            </select>
          )}

          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search announcements..."
            aria-label="Search announcements"
          />
        </div>

        {loading ? (
          <div className="announcement-empty-state">
            <h3>Loading announcements...</h3>
            <p>Please wait while we get the latest updates.</p>
          </div>
        ) : visibleAnnouncements.length === 0 ? (
          <div className="announcement-empty-state">
            <span className="announcement-empty-icon">✦</span>

            <h3>No announcements found</h3>

            <p>
              {searchText
                ? "Try another search term."
                : "There are no announcements to display yet."}
            </p>
          </div>
        ) : (
          <div className="announcement-list">
            {visibleAnnouncements.map((item) => {
              const club = clubs.find(
                (c) => String(c.id) === String(item.clubId)
              );

              const linkedEvent = events.find(
                (event) =>
                  String(event.id) === String(item.eventId) &&
                  String(event.clubId) === String(item.clubId)
              );

              const canEdit = canManageAnnouncement(
                currentUser,
                item
              );

              return (
                <article
                  className="announcement-card"
                  key={item.id}
                >
                  <div className="announcement-card-top">
                    <span className="announcement-society-tag">
                      {club?.name || "Society"}
                    </span>

                    <span className="announcement-date">
                      {formatDate(item.createdAt)}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="announcement-message">
                    {item.message}
                  </p>

                  {linkedEvent && (
                    <div className="announcement-linked-event">
                      <span className="announcement-linked-event-label">
                        RELATED EVENT
                      </span>

                      <strong>{linkedEvent.title}</strong>

                      <span>
                        {linkedEvent.date || "Date to be announced"}
                        {linkedEvent.location
                          ? ` · ${linkedEvent.location}`
                          : ""}
                      </span>

                      <Link
                        to={`/clubs/${item.clubId}#society-event-${linkedEvent.id}`}
                      >
                        View event details →
                      </Link>
                    </div>
                  )}

                  <div className="announcement-card-footer">
                    <div className="announcement-author">
                      <span className="announcement-author-avatar">
                        {(item.author || "S").charAt(0).toUpperCase()}
                      </span>

                      <div>
                        <strong>{item.author || "Society Team"}</strong>
                        <span>
                          {item.updatedAt &&
                          item.createdAt !== item.updatedAt
                            ? `Updated ${formatDate(item.updatedAt)}`
                            : "Published announcement"}
                        </span>
                      </div>
                    </div>

                    {canEdit && (
                      <div className="announcement-actions">
                        <button
                          type="button"
                          className="announcement-edit-btn"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="announcement-delete-btn"
                          onClick={() => handleDelete(item)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Announcements;

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { mockApi } from "../services/mockApi";
import {
  canManageSociety,
  canManageAnnouncement,
} from "../utils/permissions";

function Announcements() {
  const { currentUser } = useSelector((state) => state.auth);
  const { clubs } = useSelector((state) => state.clubs);

  const [searchParams] = useSearchParams();

  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const [selectedClub, setSelectedClub] = useState(
    searchParams.get("clubId") || ""
  );

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const role = currentUser?.role;
  const isAdmin = role === "admin";
  const isPresident = role === "president";

  const assignedClubId = String(currentUser?.assignedClubId || "");

  const visibleClubs = isPresident
    ? clubs.filter(
        (club) => String(club.id) === assignedClubId
      )
    : clubs;

  const canManageClub = (clubId) =>
    canManageSociety(currentUser, clubId);

  // Load announcements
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
    loadAnnouncements();
  }, [currentUser]);

  // Create or update announcement
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!selectedClub || !title.trim() || !message.trim()) {
      setError("Please complete all fields.");
      return;
    }

    if (!canManageClub(selectedClub)) {
      setError("You cannot manage this society.");
      return;
    }

    try {
      if (editingId !== null) {
        const existing = announcements.find(
          (item) =>
            String(item.id) === String(editingId)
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
            clubId: existing.clubId,
          },
          currentUser
        );
      } else {
        await mockApi.createAnnouncement(
          {
            title: title.trim(),
            message: message.trim(),
            clubId: selectedClub,
            author: currentUser?.name || currentUser?.email,
          },
          currentUser
        );
      }

      setTitle("");
      setMessage("");
      setEditingId(null);

      await loadAnnouncements();
    } catch (err) {
      setError(err.message || "Could not save the announcement.");
    }
  }

  // Edit announcement
  function handleEdit(item) {
    if (!canManageAnnouncement(currentUser, item)) {
      setError("You cannot edit this society's announcement.");
      return;
    }

    setEditingId(item.id);
    setSelectedClub(String(item.clubId));
    setTitle(item.title || "");
    setMessage(item.message || "");
    setError("");
  }

  // Delete announcement
  async function handleDelete(item) {
    if (!canManageAnnouncement(currentUser, item)) {
      setError("You cannot delete this society's announcement.");
      return;
    }

    if (!window.confirm("Delete this announcement?")) {
      return;
    }

    try {
      setError("");

      await mockApi.deleteAnnouncement(item.id, currentUser);

      await loadAnnouncements();
    } catch (err) {
      setError(err.message || "Could not delete the announcement.");
    }
  }

  // Cancel editing
  function cancelEditing() {
    setEditingId(null);
    setTitle("");
    setMessage("");
    setError("");
  }

  // Filter announcements
  const visibleAnnouncements = announcements.filter((item) => {
    if (isPresident) {
      return String(item.clubId) === assignedClubId;
    }

    if (selectedClub) {
      return String(item.clubId) === String(selectedClub);
    }

    return true;
  });

  return (
    <div className="announcements-page">
      <div className="page-heading">
        <h1>Society Announcements</h1>
        <p>Stay updated with the latest society news.</p>
      </div>

      {/* Society filter */}
      {!isPresident && (
        <div className="announcement-filter">
          <label>Filter by society</label>

          <select
            value={selectedClub}
            onChange={(e) => setSelectedClub(e.target.value)}
          >
            <option value="">All societies</option>

            {clubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Admin and President announcement form */}
      {(isAdmin || isPresident) && (
        <form
          className="announcement-form"
          onSubmit={handleSubmit}
        >
          <h2>
            {editingId !== null
              ? "Edit Announcement"
              : "Create Announcement"}
          </h2>

          <label>Society</label>

          <select
            value={selectedClub}
            onChange={(e) => setSelectedClub(e.target.value)}
            required
            disabled={isPresident || editingId !== null}
          >
            <option value="">Choose society</option>

            {visibleClubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>

          <label>Announcement title</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter announcement title"
            required
          />

          <label>Message</label>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your announcement..."
            rows="4"
            required
          />

          <button type="submit">
            {editingId !== null
              ? "Save Changes"
              : "Publish Announcement"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEditing}
            >
              Cancel Editing
            </button>
          )}
        </form>
      )}

      {/* Error message */}
      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* Announcement list */}
      <div className="announcement-list">
        {loading ? (
          <p>Loading announcements...</p>
        ) : visibleAnnouncements.length === 0 ? (
          <p>No announcements available.</p>
        ) : (
          visibleAnnouncements.map((item) => {
            const club = clubs.find(
              (c) =>
                String(c.id) === String(item.clubId)
            );

            return (
              <article
                className="announcement-card"
                key={item.id}
              >
                <h2>{item.title}</h2>

                <p>{item.message}</p>

                <small>
                  {club?.name || "Society"}
                </small>

                {canManageClub(item.clubId) && (
                  <div className="announcement-actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Announcements;

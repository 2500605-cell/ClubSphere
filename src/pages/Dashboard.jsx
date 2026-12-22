
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRegistrations } from "../features/registrations/registrationsSlice";
import {
  fetchClubs,
  createClub,
  editClub,
  removeClub,
} from "../features/clubs/clubsSlice";
import ActivityLog from "../components/ActivityLog";
import { Link } from "react-router-dom";
import { mockApi } from "../services/mockApi";
import {
  fetchEvents,
  createEventAsync,
  updateEventAsync,
  removeEventAsync,
} from "../features/events/eventsSlice";

// Compress images before saving them in localStorage.
const compressEventImage = (file) => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please select a valid image."));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      reject(new Error("Please choose an image smaller than 10 MB."));
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const image = new Image();

      image.onload = () => {
        const maxSize = 1200;
        const scale = Math.min(
          1,
          maxSize / Math.max(image.width, image.height)
        );

        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Could not process this image."));
          return;
        }

        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };

      image.onerror = () => reject(new Error("Could not read this image."));
      image.src = event.target.result;
    };

    reader.onerror = () => reject(new Error("Image upload failed."));
    reader.readAsDataURL(file);
  });
};

function Dashboard() {
  const dispatch = useDispatch();

  const registrationsLoaded = useSelector(
    (state) => state.registrations.hasLoaded
  );

  const clubs = useSelector((state) => state.clubs.clubs);
  const events = useSelector((state) => state.events.events);

  const registrations = useSelector(
    (state) => state.registrations.registrations
  );

  const admin = useSelector((state) => state.auth.currentUser);

  const clubsLoaded = useSelector((state) => state.clubs.hasLoaded);
  const eventsLoaded = useSelector((state) => state.events.hasLoaded);

  const [activeTab, setActiveTab] = useState("societies");
  const [editingClub, setEditingClub] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [message, setMessage] = useState("");
const [presidentAssignments, setPresidentAssignments] = useState([]);
const [announcements, setAnnouncements] = useState([]);
  const [clubForm, setClubForm] = useState({
    name: "",
    category: "Technology",
    description: "",
    members: 0,
  });

  const [eventForm, setEventForm] = useState({
    title: "",
    clubId: "",
    category: "Technology",
    date: "",
    time: "",
    location: "",
    description: "",
    image: "",
    seats: 50,
  });

  useEffect(() => {
    if (!clubsLoaded) {
      dispatch(fetchClubs());
    }

    if (!eventsLoaded) {
      dispatch(fetchEvents());
    }

    if (!registrationsLoaded) {
      dispatch(fetchRegistrations());
    }
  }, [dispatch, clubsLoaded, eventsLoaded, registrationsLoaded]);
  useEffect(() => {
  let isMounted = true;

  const loadSocietyData = async () => {
    try {
      const [presidents, societyAnnouncements] = await Promise.all([
        mockApi.getPresidentAssignments(admin),
        mockApi.getAnnouncements(),
      ]);

      if (isMounted) {
        setPresidentAssignments(presidents || []);
        setAnnouncements(societyAnnouncements || []);
      }
    } catch (error) {
      console.error("Could not load society overview:", error);
    }
  };

  if (admin?.role === "admin") {
    loadSocietyData();
  }

  return () => {
    isMounted = false;
  };
}, [admin]);

  const categoryStats = events.reduce((stats, event) => {
    const category = event.category || "Other";
    stats[category] = (stats[category] || 0) + 1;
    return stats;
  }, {});

  const popularEvents = events
    .map((event) => ({
      ...event,
      registrationCount: registrations.filter(
        (registration) => registration.eventId === event.id
      ).length,
    }))
    .sort((a, b) => b.registrationCount - a.registrationCount);

  const totalSeats = events.reduce(
    (total, event) => total + Number(event.seats || 0),
    0
  );

  const totalMembers = clubs.reduce(
    (total, club) => total + Number(club.members || 0),
    0
  );

  // Reset Society Form
  const resetClubForm = () => {
    setClubForm({
      name: "",
      category: "Technology",
      description: "",
      members: 0,
    });

    setEditingClub(null);
  };

  // Reset Event Form
  const resetEventForm = () => {
    setEventForm({
      title: "",
      clubId: "",
      category: "Technology",
      date: "",
      time: "",
      location: "",
      description: "",
      image: "",
      seats: 50,
    });

    setEditingEvent(null);
  };

  // Edit Society
  const handleEditClub = (club) => {
    setEditingClub(club);

    setClubForm({
      name: club.name || "",
      category: club.category || "Technology",
      description: club.description || "",
      members: club.members || 0,
    });

    setMessage("Editing society: " + club.name);

  
  };

  // Add or Update Society
  const handleClubSubmit = async (e) => {
    e.preventDefault();

    if (!clubForm.name.trim() || !clubForm.description.trim()) {
      setMessage("Please complete all society details.");
      return;
    }

    try {
      if (editingClub) {
        await dispatch(
  editClub({
    club: {
      ...editingClub,
      ...clubForm,
      id: editingClub.id,
      members: Number(clubForm.members),
    },
    user: admin,
  })
).unwrap();

        setMessage("Society updated successfully!");
      } else {
        const newClub = {
          ...clubForm,
          id: Date.now(),
          members: Number(clubForm.members),
        };

        await dispatch(createClub(newClub)).unwrap();

        setMessage("New society added successfully!");
      }

      resetClubForm();
    } catch (error) {
      setMessage(error || "Could not save society. Please try again.");
    }
  };

  // Delete Society
  const handleDeleteClub = async (id) => {
    try {
      await dispatch(
  removeClub({
    id,
    user: admin,
  })
).unwrap();
      setMessage("Society deleted successfully!");
    } catch (error) {
      setMessage(error || "Could not delete society.");
    }
  };

  // Upload Event Image
  const handleEventImage = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setMessage("Processing image...");

      const image = await compressEventImage(file);

      setEventForm((previous) => ({
        ...previous,
        image,
      }));

      setMessage("Event image uploaded successfully!");
    } catch (error) {
      setMessage(error.message || "Could not upload image.");
      e.target.value = "";
    }
  };

  // Add or Update Event
  const handleEventSubmit = async (e) => {
    e.preventDefault();

    if (
      !eventForm.title.trim() ||
      !eventForm.date ||
      !eventForm.location.trim() ||
      !eventForm.description.trim() ||
      !eventForm.clubId
    ) {
      setMessage("Please complete all event details.");
      return;
    }

    const eventData = {
      ...eventForm,
      id: editingEvent ? editingEvent.id : Date.now(),
      clubId: Number(eventForm.clubId),
      seats: Number(eventForm.seats),
    };

    try {
      if (editingEvent) {
        await dispatch(updateEventAsync(eventData)).unwrap();
        setMessage("Event updated successfully!");
      } else {
        await dispatch(createEventAsync(eventData)).unwrap();
        setMessage("New event created successfully!");
      }

      resetEventForm();
    } catch (error) {
      setMessage(error || "Could not save event.");
    }
  };

  // Delete Event
  const handleDeleteEvent = async (id) => {
    try {
      await dispatch(removeEventAsync(id)).unwrap();
      setMessage("Event deleted successfully!");
    } catch (error) {
      setMessage(error || "Could not delete event.");
    }
  };

  // Edit Event
  const handleEditEvent = (event) => {
    setEditingEvent(event);

    setEventForm({
      title: event.title || "",
      clubId: String(event.clubId || ""),
      category: event.category || "Technology",
      date: event.date || "",
      time: event.time || "",
      location: event.location || "",
      description: event.description || "",
      image: event.image || "",
      seats: event.seats || 50,
    });

    setMessage("Editing event: " + event.title);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="admin-dashboard">
      <div className="admin-heading">
        <div>
          <span className="admin-label">ADMIN CONTROL CENTER</span>
          <h1>Welcome, {admin?.name || "Admin"}</h1>
          <p>Manage your campus societies and events in one place.</p>
        </div>

        <div className="admin-avatar">ADMIN</div>
      </div>

      {/* Dashboard Statistics */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <span className="admin-stat-symbol">S</span>
          <p>Total Societies</p>
          <h2>{clubs.length}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-symbol">E</span>
          <p>Total Events</p>
          <h2>{events.length}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-symbol">M</span>
          <p>Club Members</p>
          <h2>{totalMembers}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-symbol">R</span>
          <p>Registrations</p>
          <h2>{registrations.length}</h2>
        </div>
      </div>
{/* Society-Specific Overview */}
<div className="society-overview-section">
  <div className="society-overview-heading">
    <div>
      <span className="admin-label">SOCIETY MANAGEMENT</span>
      <h2>Society Overview</h2>
      <p>
        Monitor the performance, activities and leadership
        of every campus society.
      </p>
    </div>

    <span className="society-overview-count">
      {clubs.length} Societies
    </span>
  </div>

  <div className="society-overview-grid">
    {clubs.map((club) => {
      const societyEvents = events.filter(
        (event) => String(event.clubId) === String(club.id)
      );

      const societyEventIds = societyEvents.map(
        (event) => String(event.id)
      );

      const societyRegistrations = registrations.filter(
        (registration) =>
          societyEventIds.includes(String(registration.eventId))
      );

      const societyAnnouncements = announcements.filter(
        (announcement) =>
          String(announcement.clubId) === String(club.id)
      );

      const president = presidentAssignments.find(
        (assignment) =>
          String(assignment.clubId) === String(club.id)
      );

      return (
        <div className="society-overview-card" key={club.id}>
          <div className="society-overview-card-header">
            <div className="society-overview-icon">
              {(club.name || "S").charAt(0).toUpperCase()}
            </div>

            <div>
              <h3>{club.name}</h3>
              <span>{club.category || "General Society"}</span>
            </div>
          </div>

          <p className="society-overview-description">
            {club.description || "No description available."}
          </p>

          <div className="society-overview-metrics">
            <div>
              <strong>{club.members || 0}</strong>
              <span>Members</span>
            </div>

            <div>
              <strong>{societyEvents.length}</strong>
              <span>Events</span>
            </div>

            <div>
              <strong>{societyRegistrations.length}</strong>
              <span>Registrations</span>
            </div>

            <div>
              <strong>{societyAnnouncements.length}</strong>
              <span>Announcements</span>
            </div>
          </div>

          <div className="society-president-status">
            <span className="society-president-label">
              Society President
            </span>

            {president ? (
              <div className="society-president-assigned">
                <span className="society-status-dot"></span>
                <div>
                  <strong>
                    {president.name || president.email.split("@")[0]}
                  </strong>
                  <small>{president.email}</small>
                </div>
              </div>
            ) : (
              <div className="society-president-unassigned">
                <span className="society-status-dot"></span>
                No President Assigned
              </div>
            )}
          </div>

          <div className="society-overview-actions">
            <Link
              to={`/societies/${club.id}`}
              className="society-overview-link"
            >
              View Society
            </Link>

            <button
  type="button"
  className="society-overview-manage"
  onClick={() => {
    setActiveTab("societies");
    handleEditClub(club);

    setTimeout(() => {
      document
        .getElementById("society-form-panel")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
    }, 150);
  }}
>
  Manage Society
</button>
          </div>
        </div>
      );
    })}

    {clubs.length === 0 && (
      <p>No societies are available yet.</p>
    )}
  </div>
</div>
      {/* Statistics and Analytics */}
      <div className="admin-management">
        <div className="admin-panel">
          <h2>Events by Category</h2>
          <p>See how campus activities are distributed.</p>

          {Object.entries(categoryStats).map(([category, count]) => {
            const percentage =
              events.length > 0 ? (count / events.length) * 100 : 0;

            return (
              <div key={category} style={{ marginBottom: "18px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "6px",
                  }}
                >
                  <strong>{category}</strong>
                  <span>{count} events</span>
                </div>

                <div
                  style={{
                    height: "10px",
                    background: "#e9e2dc",
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: "100%",
                      background: "#b66d52",
                      borderRadius: "10px",
                    }}
                  />
                </div>
              </div>
            );
          })}

          {events.length === 0 && <p>No event data available.</p>}
        </div>

        <div className="admin-panel">
          <h2>Most Popular Events</h2>
          <p>Ranked by student registrations.</p>

          {popularEvents.slice(0, 5).map((event, index) => (
            <div className="admin-list-item" key={event.id}>
              <div className="admin-item-info">
                {event.image ? (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="admin-event-thumbnail"
                  />
                ) : (
                  <span className="admin-item-icon">EVENT</span>
                )}

                <div>
                  <h3>
                    {index + 1}. {event.title}
                  </h3>
                  <p>{event.category}</p>
                </div>
              </div>

              <strong>{event.registrationCount} registrations</strong>
            </div>
          ))}

          {events.length === 0 && <p>No events available yet.</p>}
        </div>
      </div>

      {/* Additional Statistics */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <span className="admin-stat-symbol">S</span>
          <p>Total Available Seats</p>
          <h2>{totalSeats}</h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-symbol">A</span>
          <p>Average Registrations</p>
          <h2>
            {events.length > 0
              ? (registrations.length / events.length).toFixed(1)
              : "0"}
          </h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-symbol">P</span>
          <p>Most Popular Event</p>
          <h2 style={{ fontSize: "18px" }}>
            {popularEvents[0]?.title || "No events"}
          </h2>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-symbol">M</span>
          <p>Total Club Members</p>
          <h2>{totalMembers}</h2>
        </div>
      </div>

      {/* Dashboard Navigation */}
      <div className="admin-tabs">
        <button
          className={
            activeTab === "societies" ? "admin-tab active" : "admin-tab"
          }
          onClick={() => {
            setActiveTab("societies");
            setMessage("");
          }}
        >
          Manage Societies
        </button>

        <button
          className={
            activeTab === "events" ? "admin-tab active" : "admin-tab"
          }
          onClick={() => {
            setActiveTab("events");
            setMessage("");
          }}
        >
          Manage Events
        </button>
      </div>

      {message && <div className="admin-message">{message}</div>}

      {/* Society Management */}
      {activeTab === "societies" && (
        <div className="admin-management">
          <div className="admin-panel" id="society-form-panel">
  <h2>{editingClub ? "Edit Society" : "Add New Society"}</h2>
            <p>Enter the details of your campus society.</p>

            <form className="admin-form" onSubmit={handleClubSubmit}>
              <label>Society Name</label>
              <input
                type="text"
                placeholder="e.g. Robotics Society"
                value={clubForm.name}
                onChange={(e) =>
                  setClubForm({
                    ...clubForm,
                    name: e.target.value,
                  })
                }
                required
              />

              <label>Category</label>
              <select
                value={clubForm.category}
                onChange={(e) =>
                  setClubForm({
                    ...clubForm,
                    category: e.target.value,
                  })
                }
              >
                <option>Technology</option>
                <option>Arts</option>
                <option>Sports</option>
                <option>Education</option>
                <option>Literature</option>
                <option>Social</option>
                <option>Other</option>
              </select>

              <label>Description</label>
              <textarea
                placeholder="Describe your society..."
                value={clubForm.description}
                onChange={(e) =>
                  setClubForm({
                    ...clubForm,
                    description: e.target.value,
                  })
                }
                required
              />

              <label>Initial Members</label>
              <input
                type="number"
                min="0"
                value={clubForm.members}
                onChange={(e) =>
                  setClubForm({
                    ...clubForm,
                    members: e.target.value,
                  })
                }
                required
              />

              <button type="submit" className="admin-submit">
                {editingClub ? "Save Changes" : "Add Society"}
              </button>

              {editingClub && (
                <button
                  type="button"
                  className="admin-cancel"
                  onClick={resetClubForm}
                >
                  Cancel Editing
                </button>
              )}
            </form>
          </div>

          <div className="admin-panel">
            <h2>Existing Societies</h2>
            <p>Manage your registered campus societies.</p>

            <div className="admin-list">
              {clubs.map((club) => (
                <div className="admin-list-item" key={club.id}>
                  <div className="admin-item-info">
                    <span className="admin-item-icon">
                      {(club.name || "S").charAt(0).toUpperCase()}
                    </span>

                    <div>
                      <h3>{club.name}</h3>
                      <p>
                        {club.category} · {club.members || 0} members
                      </p>
                    </div>
                  </div>

                  <div className="admin-actions">
                    <button
                      className="admin-edit"
                      onClick={() => handleEditClub(club)}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete"
                      onClick={() => handleDeleteClub(club.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {clubs.length === 0 && <p>No societies available yet.</p>}
            </div>
          </div>
        </div>
      )}

      {/* Event Management */}
      {activeTab === "events" && (
        <div className="admin-management">
          <div className="admin-panel">
            <h2>{editingEvent ? "Edit Event" : "Create New Event"}</h2>
            <p>Organize a new campus activity.</p>

            <form className="admin-form" onSubmit={handleEventSubmit}>
              <label>Event Name</label>
              <input
                type="text"
                placeholder="e.g. AI Workshop"
                value={eventForm.title}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    title: e.target.value,
                  })
                }
                required
              />

              <label>Organizing Society</label>
              <select
                value={eventForm.clubId}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    clubId: e.target.value,
                  })
                }
                required
              >
                <option value="">Select a society</option>

                {clubs.map((club) => (
                  <option key={club.id} value={club.id}>
                    {club.name}
                  </option>
                ))}
              </select>

              <label>Category</label>
              <select
                value={eventForm.category}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    category: e.target.value,
                  })
                }
              >
                <option>Technology</option>
                <option>Arts</option>
                <option>Sports</option>
                <option>Education</option>
                <option>Literature</option>
                <option>Social</option>
              </select>

              <label>Date</label>
              <input
                type="date"
                value={eventForm.date}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    date: e.target.value,
                  })
                }
                required
              />

              <label>Time</label>
              <input
                type="time"
                value={eventForm.time}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    time: e.target.value,
                  })
                }
                required
              />

              <label>Location</label>
              <input
                type="text"
                placeholder="e.g. Main Auditorium"
                value={eventForm.location}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    location: e.target.value,
                  })
                }
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Describe the event..."
                value={eventForm.description}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    description: e.target.value,
                  })
                }
                required
              />

              <label>Event Cover Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleEventImage}
              />

              <small className="event-upload-help">
                Choose an image up to 10 MB. It will be resized automatically.
              </small>

              {eventForm.image && (
                <div className="event-upload-preview">
                  <img src={eventForm.image} alt="Event preview" />

                  <button
                    type="button"
                    className="admin-cancel"
                    onClick={() =>
                      setEventForm((previous) => ({
                        ...previous,
                        image: "",
                      }))
                    }
                  >
                    Remove Image
                  </button>
                </div>
              )}

              <label>Available Seats</label>
              <input
                type="number"
                min="1"
                value={eventForm.seats}
                onChange={(e) =>
                  setEventForm({
                    ...eventForm,
                    seats: e.target.value,
                  })
                }
                required
              />

              <button type="submit" className="admin-submit">
                {editingEvent ? "Save Changes" : "Create Event"}
              </button>

              {editingEvent && (
                <button
                  type="button"
                  className="admin-cancel"
                  onClick={resetEventForm}
                >
                  Cancel Editing
                </button>
              )}
            </form>
          </div>

          <div className="admin-panel">
            <h2>Existing Events</h2>
            <p>View and manage campus activities.</p>

            <div className="admin-list">
              {events.map((event) => (
                <div className="admin-list-item" key={event.id}>
                  <div className="admin-item-info">
                    {event.image ? (
                      <img
                        src={event.image}
                        alt={event.title}
                        className="admin-event-thumbnail"
                      />
                    ) : (
                      <span className="admin-item-icon">EVENT</span>
                    )}

                    <div>
                      <h3>{event.title}</h3>
                      <p>
                        {event.date} · {event.location}
                      </p>
                    </div>
                  </div>

                  <div className="admin-actions">
                    <button
                      className="admin-edit"
                      onClick={() => handleEditEvent(event)}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete"
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {events.length === 0 && <p>No events available yet.</p>}
            </div>
          </div>
        </div>
      )}

      {/* Activity Log */}
      <div style={{ marginTop: "30px" }}>
        <ActivityLog />
      </div>
    </section>
  );
}

export default Dashboard;

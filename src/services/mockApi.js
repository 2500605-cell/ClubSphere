
const delay = (ms) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        reject(new Error("You are offline. Please check your internet connection."));
      } else {
        resolve();
      }
    }, ms);
  });

const simulateFailure = () => {
  if (Math.random() < 0.13) {
    throw new Error("Something went wrong. Please try again.");
  }
};

const loadSavedData = (key, defaultData) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultData;
  } catch {
    return defaultData;
  }
};

const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const recordActivity = (action, details, type) => {
  const activities = loadSavedData("clubsphere_activities", []);

  activities.unshift({
    id: Date.now() + Math.random(),
    action,
    details,
    type,
    date: new Date().toISOString(),
  });

  saveData("clubsphere_activities", activities.slice(0, 100));
};

let clubs = [
  { id: 1, name: "Tech Society", category: "Technology", description: "Explore coding, AI and innovation.", icon: "💻", members: 120 },
  { id: 2, name: "Creative Minds", category: "Arts", description: "Express creativity through art and photography.", icon: "🎨", members: 85 },
  { id: 3, name: "Sports Club", category: "Sports", description: "Stay active and compete in sports.", icon: "🏆", members: 150 },
  { id: 4, name: "Debate Society", category: "Education", description: "Develop confidence and communication skills.", icon: "🎤", members: 65 },
  { id: 5, name: "Literary Circle", category: "Literature", description: "Discover books, poetry and writing.", icon: "📚", members: 45 },
];

const students = [
  { id: 1, name: "Ali Ahmed", email: "ali@example.com" },
  { id: 2, name: "Sara Khan", email: "sara@example.com" },
  { id: 3, name: "Usman Malik", email: "usman@example.com" },
  { id: 4, name: "Ayesha Noor", email: "ayesha@example.com" },
  { id: 5, name: "Hamza Ali", email: "hamza@example.com" },
];

let events = [
  {
    id: 1, clubId: 1, title: "Coding Hackathon",
    category: "Technology", date: "2026-12-25",
    time: "10:00 AM", location: "Computer Lab",
    description: "Build innovative projects and compete with talented developers.",
    icon: "💻", seats: 50,
  },
  {
    id: 2, clubId: 2, title: "Photography Exhibition",
    category: "Arts", date: "2026-12-27",
    time: "12:00 PM", location: "Main Auditorium",
    description: "Showcase your creativity through amazing photography.",
    icon: "📸", seats: 40,
  },
  {
    id: 3, clubId: 3, title: "Sports Championship",
    category: "Sports", date: "2026-12-29",
    time: "09:00 AM", location: "University Sports Ground",
    description: "Compete, support your teams and celebrate sportsmanship.",
    icon: "🏆", seats: 100,
  },
  {
    id: 4, clubId: 4, title: "Debate Competition",
    category: "Education", date: "2026-12-30",
    time: "11:00 AM", location: "Seminar Hall",
    description: "Share ideas and demonstrate your public speaking skills.",
    icon: "🎤", seats: 60,
  },
  {
    id: 5, clubId: 5, title: "Book Reading Session",
    category: "Literature", date: "2026-12-31",
    time: "02:00 PM", location: "University Library",
    description: "Enjoy an engaging afternoon of books and discussions.",
    icon: "📚", seats: 30,
  },
];

let registrations = [];
let presidentAssignments = [];
let announcements = [];

clubs = loadSavedData("clubsphere_clubs", clubs);
events = loadSavedData("clubsphere_events", events);
registrations = loadSavedData("clubsphere_registrations", registrations);
presidentAssignments = loadSavedData("clubsphere_presidents", presidentAssignments);
announcements = loadSavedData("clubsphere_announcements", announcements);

const requireAdmin = (user) => {
  if (user?.role !== "admin") {
    throw new Error("Only the main admin can perform this action.");
  }
};

const canManageSociety = (user, clubId) => {
  if (user?.role === "admin") return true;
  if (user?.role !== "president") return false;

  const assignment = presidentAssignments.find(
    (item) =>
      item.email?.toLowerCase() === user.email?.toLowerCase() &&
      String(item.clubId) === String(clubId)
  );

  return Boolean(assignment) &&
    String(user.assignedClubId) === String(clubId);
};

export const mockApi = {
  getClubs: async () => {
    await delay(500);
    simulateFailure();
    return clubs;
  },

  getEvents: async () => {
    await delay(500);
    simulateFailure();
    return events;
  },

  getStudents: async () => {
    await delay(500);
    simulateFailure();
    return students;
  },

  // REGISTRATION ACCESS

  getRegistrations: async (user) => {
    await delay(500);
    simulateFailure();

    if (user?.role === "admin") {
      return registrations;
    }

    if (user?.role === "student" && user.email) {
      return registrations.filter(
        (item) =>
          item.studentEmail?.toLowerCase() === user.email.toLowerCase()
      );
    }

    return [];
  },

  getActivities: async () => {
    await delay(300);
    return loadSavedData("clubsphere_activities", []);
  },

  createRegistration: async (registration, user) => {
    await delay(500);
    simulateFailure();

    if (user?.role !== "student" || !user.email) {
      throw new Error("Only logged-in students can register for events.");
    }

    if (
      registration.studentEmail?.toLowerCase() !== user.email.toLowerCase()
    ) {
      throw new Error("You can only register using your own student account.");
    }

    const event = events.find(
      (item) => String(item.id) === String(registration.eventId)
    );

    if (!event) {
      throw new Error("Event not found.");
    }

    const duplicate = registrations.some(
      (item) =>
        String(item.eventId) === String(registration.eventId) &&
        item.studentEmail?.toLowerCase() === user.email.toLowerCase()
    );

    if (duplicate) {
      throw new Error("You are already registered for this event.");
    }

    const newRegistration = {
      ...registration,
      studentEmail: user.email,
    };

    registrations = [...registrations, newRegistration];
    saveData("clubsphere_registrations", registrations);

    recordActivity(
      "Event Registration",
      `${user.email} registered for ${event.title}.`,
      "registration"
    );

    return newRegistration;
  },

  deleteRegistration: async (id, user) => {
    await delay(500);
    simulateFailure();

    if (!user || !["admin", "student"].includes(user.role)) {
      throw new Error("You are not allowed to cancel registrations.");
    }

    const registration = registrations.find(
      (item) => String(item.id) === String(id)
    );

    if (!registration) {
      throw new Error("Registration not found.");
    }

    if (
      user.role === "student" &&
      registration.studentEmail?.toLowerCase() !== user.email?.toLowerCase()
    ) {
      throw new Error("You can only cancel your own registration.");
    }

    registrations = registrations.filter(
      (item) => String(item.id) !== String(id)
    );

    saveData("clubsphere_registrations", registrations);

    recordActivity(
      "Registration Cancelled",
      `${registration.studentEmail} cancelled registration.`,
      "registration"
    );

    return id;
  },

  // SOCIETY MANAGEMENT

  createClub: async (club, user) => {
    await delay(500);
    simulateFailure();
    requireAdmin(user);

    const newClub = {
      ...club,
      id: club.id || Date.now(),
    };

    clubs = [...clubs, newClub];
    saveData("clubsphere_clubs", clubs);

    recordActivity("Society Created", `Created society: ${newClub.name}.`, "club");
    return newClub;
  },

  updateClub: async (updatedClub, user) => {
    await delay(500);
    simulateFailure();

    const existing = clubs.find(
      (club) => String(club.id) === String(updatedClub.id)
    );

    if (!existing) throw new Error("Society not found.");

    if (!canManageSociety(user, existing.id)) {
      throw new Error("You are not allowed to manage this society.");
    }

    const saved = {
      ...existing,
      ...updatedClub,
      id: existing.id,
    };

    clubs = clubs.map((club) =>
      String(club.id) === String(saved.id) ? saved : club
    );

    saveData("clubsphere_clubs", clubs);

    recordActivity("Society Updated", `Updated society: ${saved.name}.`, "club");
    return saved;
  },

  deleteClub: async (id, user) => {
    await delay(500);
    simulateFailure();

    const club = clubs.find((item) => String(item.id) === String(id));

    if (!club) throw new Error("Society not found.");

    requireAdmin(user);

    clubs = clubs.filter((item) => String(item.id) !== String(id));
    saveData("clubsphere_clubs", clubs);

    recordActivity("Society Deleted", `Deleted society: ${club.name}.`, "club");
    return id;
  },

  // EVENT MANAGEMENT

  createEvent: async (event, user) => {
    await delay(500);
    simulateFailure();

    if (!canManageSociety(user, event.clubId)) {
      throw new Error("You cannot create events for this society.");
    }

    const newEvent = { ...event, id: event.id || Date.now() };
    events = [...events, newEvent];
    saveData("clubsphere_events", events);

    recordActivity("Event Created", `Created event: ${newEvent.title}.`, "event");
    return newEvent;
  },

  updateEvent: async (updatedEvent, user) => {
    await delay(500);
    simulateFailure();

    const existing = events.find(
      (item) => String(item.id) === String(updatedEvent.id)
    );

    if (!existing) throw new Error("Event not found.");

    if (!canManageSociety(user, existing.clubId)) {
      throw new Error("You cannot edit this event.");
    }

    const saved = {
      ...existing,
      ...updatedEvent,
      clubId: existing.clubId,
    };

    events = events.map((item) =>
      String(item.id) === String(saved.id) ? saved : item
    );

    saveData("clubsphere_events", events);
    recordActivity("Event Updated", `Updated event: ${saved.title}.`, "event");

    return saved;
  },

  deleteEvent: async (id, user) => {
    await delay(500);
    simulateFailure();

    const event = events.find((item) => String(item.id) === String(id));
    if (!event) throw new Error("Event not found.");

    if (!canManageSociety(user, event.clubId)) {
      throw new Error("You cannot delete this event.");
    }

    events = events.filter((item) => String(item.id) !== String(id));
    saveData("clubsphere_events", events);

    recordActivity("Event Deleted", `Deleted event: ${event.title}.`, "event");
    return id;
  },

  // ANNOUNCEMENTS

  getAnnouncements: async (user) => {
    await delay(300);

    if (user?.role === "president") {
      return announcements.filter((item) =>
        canManageSociety(user, item.clubId)
      );
    }

    return announcements;
  },

  createAnnouncement: async (announcement, user) => {
    await delay(300);

    if (!canManageSociety(user, announcement.clubId)) {
      throw new Error("You are not allowed to publish announcements for this society.");
    }

    const newAnnouncement = {
      ...announcement,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    announcements = [newAnnouncement, ...announcements];
    saveData("clubsphere_announcements", announcements);

    recordActivity("Announcement Published", `Published announcement: ${newAnnouncement.title}`, "announcement");
    return newAnnouncement;
  },

  updateAnnouncement: async (updatedAnnouncement, user) => {
    await delay(300);

    const existing = announcements.find(
      (item) => String(item.id) === String(updatedAnnouncement.id)
    );

    if (!existing) throw new Error("Announcement not found.");

    if (!canManageSociety(user, existing.clubId)) {
      throw new Error("You cannot edit this announcement.");
    }

    const saved = {
      ...existing,
      ...updatedAnnouncement,
      clubId: existing.clubId,
      updatedAt: new Date().toISOString(),
    };

    announcements = announcements.map((item) =>
      String(item.id) === String(saved.id) ? saved : item
    );

    saveData("clubsphere_announcements", announcements);
    return saved;
  },

  deleteAnnouncement: async (id, user) => {
    await delay(300);

    const existing = announcements.find(
      (item) => String(item.id) === String(id)
    );

    if (!existing) throw new Error("Announcement not found.");

    if (!canManageSociety(user, existing.clubId)) {
      throw new Error("You cannot delete this announcement.");
    }

    announcements = announcements.filter(
      (item) => String(item.id) !== String(id)
    );

    saveData("clubsphere_announcements", announcements);

    recordActivity("Announcement Deleted", `Deleted announcement ID: ${id}`, "announcement");
    return id;
  },

  // PRESIDENT MANAGEMENT

  authenticatePresident: async (email, password) => {
    await delay(300);

    const cleanEmail = email.trim().toLowerCase();

    const assignment = presidentAssignments.find(
      (item) => item.email?.trim().toLowerCase() === cleanEmail
    );

    if (!assignment) {
      throw new Error("This email has not been assigned as a society president.");
    }

    if (!assignment.password || assignment.password !== password) {
      throw new Error("Incorrect president password.");
    }

    return {
      email: assignment.email,
      name: assignment.name || cleanEmail.split("@")[0],
      clubId: assignment.clubId,
    };
  },

  getPresidentAssignments: async (user) => {
    await delay(300);

    if (user?.role === "admin") return presidentAssignments;

    if (user?.role === "president") {
      return presidentAssignments.filter(
        (item) =>
          item.email?.toLowerCase() === user.email?.toLowerCase() &&
          String(item.clubId) === String(user.assignedClubId)
      );
    }

    throw new Error("You are not allowed to view president assignments.");
  },

  assignPresident: async (assignment, user) => {
    await delay(300);
    requireAdmin(user);

    const email = assignment.email.trim().toLowerCase();

    if (!assignment.password || assignment.password.length < 6) {
      throw new Error("President password must be at least 6 characters long.");
    }

    if (!clubs.some((club) => String(club.id) === String(assignment.clubId))) {
      throw new Error("Society not found.");
    }

    const duplicate = presidentAssignments.some(
      (item) =>
        String(item.clubId) === String(assignment.clubId) ||
        item.email?.toLowerCase() === email
    );

    if (duplicate) {
      throw new Error("This society already has a president, or this email is already assigned.");
    }

    const newAssignment = {
      ...assignment,
      email,
      clubId: String(assignment.clubId),
      id: Date.now(),
    };

    presidentAssignments = [...presidentAssignments, newAssignment];
    saveData("clubsphere_presidents", presidentAssignments);

    return newAssignment;
  },

  removePresident: async (id, user) => {
    await delay(300);
    requireAdmin(user);

    if (!presidentAssignments.some((item) => String(item.id) === String(id))) {
      throw new Error("President assignment not found.");
    }

    presidentAssignments = presidentAssignments.filter(
      (item) => String(item.id) !== String(id)
    );

    saveData("clubsphere_presidents", presidentAssignments);
    return id;
  },
};

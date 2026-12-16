
// Simulated API delay with offline detection
const delay = (ms) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!navigator.onLine) {
        reject(
          new Error(
            "You are offline. Please check your internet connection and try again."
          )
        );
      } else {
        resolve();
      }
    }, ms);
  });

// Simulate occasional API errors
const simulateFailure = () => {
  if (Math.random() < 0.13) {
    throw new Error("Something went wrong. Please try again.");
  }
};

// Load saved data
const loadSavedData = (key, defaultData) => {
  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : defaultData;
  } catch {
    return defaultData;
  }
};

// Save data
const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Record an activity
const recordActivity = (action, details, type) => {
  const activities = loadSavedData("clubsphere_activities", []);

  const newActivity = {
    id: Date.now() + Math.random(),
    action,
    details,
    type,
    date: new Date().toISOString(),
  };

  activities.unshift(newActivity);

  // Keep the latest 100 activities
  saveData("clubsphere_activities", activities.slice(0, 100));
};

// Sample clubs
let clubs = [
<<<<<<< HEAD
  {
    id: 1,
    name: "Tech Society",
    category: "Technology",
    description: "Explore coding, AI and innovation.",
    icon: "💻",
    members: 120,
  },
  {
    id: 2,
    name: "Creative Minds",
    category: "Arts",
    description: "Express creativity through art and photography.",
    icon: "🎨",
    members: 85,
  },
  {
    id: 3,
    name: "Sports Club",
    category: "Sports",
    description: "Stay active and compete in sports.",
    icon: "🏆",
    members: 150,
  },
  {
    id: 4,
    name: "Debate Society",
    category: "Education",
    description: "Develop confidence and communication skills.",
    icon: "🎤",
    members: 65,
  },
  {
    id: 5,
    name: "Literary Circle",
    category: "Literature",
    description: "Discover books, poetry and writing.",
    icon: "📚",
    members: 45,
  },
=======
  { id: 1, name: "Tech Society", category: "Technology", description: "Explore coding, AI and innovation.", icon: "💻", members: 120 },
  { id: 2, name: "Creative Minds", category: "Arts", description: "Express creativity through art and photography.", icon: "🎨", members: 85 },
  { id: 3, name: "Sports Club", category: "Sports", description: "Stay active and compete in sports.", icon: "🏆", members: 150 },
  { id: 4, name: "Debate Society", category: "Education", description: "Develop confidence and communication skills.", icon: "🎤", members: 65 },
  { id: 5, name: "Literary Circle", category: "Literature", description: "Discover books, poetry and writing.", icon: "📚", members: 45 },
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
];

// Sample students
const students = [
  { id: 1, name: "Ali Ahmed", email: "ali@example.com" },
  { id: 2, name: "Sara Khan", email: "sara@example.com" },
  { id: 3, name: "Usman Malik", email: "usman@example.com" },
  { id: 4, name: "Ayesha Noor", email: "ayesha@example.com" },
  { id: 5, name: "Hamza Ali", email: "hamza@example.com" },
];

// Sample events
let events = [
  {
    id: 1,
    clubId: 1,
    title: "Coding Hackathon",
    category: "Technology",
    date: "2026-12-15",
    time: "10:00 AM",
    location: "Computer Lab",
<<<<<<< HEAD
    description:
      "Build innovative projects and compete with talented developers.",
=======
    description: "Build innovative projects and compete with talented developers.",
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    icon: "💻",
    seats: 50,
  },
  {
    id: 2,
    clubId: 2,
    title: "Photography Exhibition",
    category: "Arts",
    date: "2026-12-17",
    time: "12:00 PM",
    location: "Main Auditorium",
<<<<<<< HEAD
    description:
      "Showcase your creativity through amazing photography.",
=======
    description: "Showcase your creativity through amazing photography.",
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    icon: "📸",
    seats: 40,
  },
  {
    id: 3,
    clubId: 3,
    title: "Sports Championship",
    category: "Sports",
    date: "2026-12-19",
    time: "09:00 AM",
    location: "University Sports Ground",
<<<<<<< HEAD
    description:
      "Compete, support your teams and celebrate sportsmanship.",
=======
    description: "Compete, support your teams and celebrate sportsmanship.",
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    icon: "🏆",
    seats: 100,
  },
  {
    id: 4,
    clubId: 4,
    title: "Debate Competition",
    category: "Education",
    date: "2026-12-21",
    time: "11:00 AM",
    location: "Seminar Hall",
<<<<<<< HEAD
    description:
      "Share ideas and demonstrate your public speaking skills.",
=======
    description: "Share ideas and demonstrate your public speaking skills.",
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    icon: "🎤",
    seats: 60,
  },
  {
    id: 5,
    clubId: 5,
    title: "Book Reading Session",
    category: "Literature",
    date: "2026-12-23",
    time: "02:00 PM",
    location: "University Library",
<<<<<<< HEAD
    description:
      "Enjoy an engaging afternoon of books and discussions.",
=======
    description: "Enjoy an engaging afternoon of books and discussions.",
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    icon: "📚",
    seats: 30,
  },
];

// Sample registrations
let registrations = [];

<<<<<<< HEAD
// Society president assignments
let presidentAssignments = [];

// Society announcements
let announcements = [];

// Restore saved data
clubs = loadSavedData("clubsphere_clubs", clubs);
events = loadSavedData("clubsphere_events", events);
registrations = loadSavedData(
  "clubsphere_registrations",
  registrations
);
presidentAssignments = loadSavedData(
  "clubsphere_presidents",
  presidentAssignments
);
announcements = loadSavedData(
  "clubsphere_announcements",
  announcements
);

// Role and society permission checks
const requireAdmin = (user) => {
  if (user?.role !== "admin") {
    throw new Error("Only the main admin can perform this action.");
  }
};

const canManageSociety = (user, clubId) => {
  if (user?.role === "admin") {
    return true;
  }

  if (user?.role !== "president") {
    return false;
  }

  const assignment = presidentAssignments.find(
    (item) =>
      item.email?.toLowerCase() === user.email?.toLowerCase() &&
      String(item.clubId) === String(clubId)
  );

  return (
    Boolean(assignment) &&
    String(user.assignedClubId) === String(clubId)
  );
};

// Simulated API
export const mockApi = {
  // Get clubs
=======
// Restore saved data
clubs = loadSavedData("clubsphere_clubs", clubs);
events = loadSavedData("clubsphere_events", events);
registrations = loadSavedData("clubsphere_registrations", registrations);

// Simulated API
export const mockApi = {
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  getClubs: async () => {
    await delay(700);
    simulateFailure();
    return clubs;
  },

<<<<<<< HEAD
  // Get events
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  getEvents: async () => {
    await delay(700);
    simulateFailure();
    return events;
  },

<<<<<<< HEAD
  // Get students
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  getStudents: async () => {
    await delay(700);
    simulateFailure();
    return students;
  },

<<<<<<< HEAD
  // Get registrations
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
  getRegistrations: async () => {
    await delay(700);
    simulateFailure();
    return registrations;
  },

  // Get activity log
  getActivities: async () => {
    await delay(300);
    return loadSavedData("clubsphere_activities", []);
  },

  // Register student
  createRegistration: async (registration) => {
    await delay(700);
    simulateFailure();

    const alreadyRegistered = registrations.some(
      (item) =>
        item.eventId === registration.eventId &&
        item.studentEmail === registration.studentEmail
    );

    if (alreadyRegistered) {
      throw new Error("You are already registered for this event.");
    }

    registrations = [...registrations, registration];
<<<<<<< HEAD

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    saveData("clubsphere_registrations", registrations);

    const event = events.find(
      (item) => item.id === registration.eventId
    );

    recordActivity(
      "Event Registration",
<<<<<<< HEAD
      `${registration.studentEmail} registered for ${
        event?.title || "an event"
      }.`,
=======
      `${registration.studentEmail} registered for ${event?.title || "an event"}.`,
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
      "registration"
    );

    return registration;
  },

  // Cancel registration
  deleteRegistration: async (id) => {
    await delay(700);
    simulateFailure();

    const registration = registrations.find(
      (item) => item.id === id
    );

    if (!registration) {
      throw new Error("Registration not found.");
    }

    const event = events.find(
      (item) => item.id === registration.eventId
    );

    registrations = registrations.filter(
      (item) => item.id !== id
    );

    saveData("clubsphere_registrations", registrations);

    recordActivity(
      "Registration Cancelled",
<<<<<<< HEAD
      `${registration.studentEmail} cancelled registration for ${
        event?.title || "an event"
      }.`,
=======
      `${registration.studentEmail} cancelled registration for ${event?.title || "an event"}.`,
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
      "registration"
    );

    return id;
  },

  // Create club
  createClub: async (club) => {
    await delay(700);
    simulateFailure();

    clubs = [...clubs, club];
<<<<<<< HEAD

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    saveData("clubsphere_clubs", clubs);

    recordActivity(
      "Society Created",
      `Created society: ${club.name}.`,
      "club"
    );

    return club;
  },

  // Update club
  updateClub: async (updatedClub) => {
    await delay(700);
    simulateFailure();

    const exists = clubs.some(
      (club) => club.id === updatedClub.id
    );

    if (!exists) {
      throw new Error("Society not found.");
    }

    clubs = clubs.map((club) =>
      club.id === updatedClub.id ? updatedClub : club
    );

    saveData("clubsphere_clubs", clubs);

    recordActivity(
      "Society Updated",
      `Updated society: ${updatedClub.name}.`,
      "club"
    );

    return updatedClub;
  },

  // Delete club
  deleteClub: async (id) => {
    await delay(700);
    simulateFailure();

    const club = clubs.find((item) => item.id === id);

    if (!club) {
      throw new Error("Society not found.");
    }

    clubs = clubs.filter((item) => item.id !== id);
<<<<<<< HEAD

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    saveData("clubsphere_clubs", clubs);

    recordActivity(
      "Society Deleted",
      `Deleted society: ${club.name}.`,
      "club"
    );

    return id;
  },

  // Create event
  createEvent: async (event) => {
    await delay(700);
    simulateFailure();

    events = [...events, event];
<<<<<<< HEAD

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    saveData("clubsphere_events", events);

    recordActivity(
      "Event Created",
      `Created event: ${event.title}.`,
      "event"
    );

    return event;
  },

  // Update event
  updateEvent: async (updatedEvent) => {
    await delay(700);
    simulateFailure();

    const exists = events.some(
      (event) => event.id === updatedEvent.id
    );

    if (!exists) {
      throw new Error("Event not found.");
    }

    events = events.map((event) =>
      event.id === updatedEvent.id ? updatedEvent : event
    );

    saveData("clubsphere_events", events);

    recordActivity(
      "Event Updated",
      `Updated event: ${updatedEvent.title}.`,
      "event"
    );

    return updatedEvent;
  },

  // Delete event
  deleteEvent: async (id) => {
    await delay(700);
    simulateFailure();

    const event = events.find((item) => item.id === id);

    if (!event) {
      throw new Error("Event not found.");
    }

    events = events.filter((item) => item.id !== id);
<<<<<<< HEAD

=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
    saveData("clubsphere_events", events);

    recordActivity(
      "Event Deleted",
      `Deleted event: ${event.title}.`,
      "event"
    );

    return id;
  },
<<<<<<< HEAD

  // Get society announcements
  getAnnouncements: async (user) => {
    await delay(300);

    if (user?.role === "president") {
      return announcements.filter((item) =>
        canManageSociety(user, item.clubId)
      );
    }

    return announcements;
  },

  // Create announcement
  createAnnouncement: async (announcement, user) => {
    await delay(300);

    if (!canManageSociety(user, announcement.clubId)) {
      throw new Error(
        "You are not allowed to publish announcements for this society."
      );
    }

    const newAnnouncement = {
      ...announcement,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    announcements = [newAnnouncement, ...announcements];

    saveData("clubsphere_announcements", announcements);

    recordActivity(
      "Announcement Published",
      `Published announcement: ${newAnnouncement.title}`,
      "announcement"
    );

    return newAnnouncement;
  },

  // Update announcement
  updateAnnouncement: async (updatedAnnouncement, user) => {
    await delay(300);

    const existing = announcements.find(
      (item) =>
        String(item.id) === String(updatedAnnouncement.id)
    );

    if (!existing) {
      throw new Error("Announcement not found.");
    }

    if (!canManageSociety(user, existing.clubId)) {
      throw new Error("You cannot edit this announcement.");
    }

    if (
      String(updatedAnnouncement.clubId) !==
        String(existing.clubId) &&
      !canManageSociety(user, updatedAnnouncement.clubId)
    ) {
      throw new Error(
        "You cannot move this announcement to another society."
      );
    }

    const savedAnnouncement = {
      ...existing,
      ...updatedAnnouncement,
      updatedAt: new Date().toISOString(),
    };

    announcements = announcements.map((item) =>
      String(item.id) === String(savedAnnouncement.id)
        ? savedAnnouncement
        : item
    );

    saveData("clubsphere_announcements", announcements);

    return savedAnnouncement;
  },

  // Delete announcement
  deleteAnnouncement: async (id, user) => {
    await delay(300);

    const existing = announcements.find(
      (item) => String(item.id) === String(id)
    );

    if (!existing) {
      throw new Error("Announcement not found.");
    }

    if (!canManageSociety(user, existing.clubId)) {
      throw new Error("You cannot delete this announcement.");
    }

    announcements = announcements.filter(
      (item) => String(item.id) !== String(id)
    );

    saveData("clubsphere_announcements", announcements);

    recordActivity(
      "Announcement Deleted",
      `Deleted announcement ID: ${id}`,
      "announcement"
    );

    return id;
  },

  // Authenticate a society president
  authenticatePresident: async (email, password) => {
    await delay(300);

    const cleanEmail = email.trim().toLowerCase();

    const assignment = presidentAssignments.find(
      (item) =>
        item.email?.trim().toLowerCase() === cleanEmail
    );

    if (!assignment) {
      throw new Error(
        "This email has not been assigned as a society president."
      );
    }

    if (
      !assignment.password ||
      assignment.password !== password
    ) {
      throw new Error("Incorrect president password.");
    }

    return {
      email: assignment.email,
      name: assignment.name || cleanEmail.split("@")[0],
      clubId: assignment.clubId,
    };
  },

  // Get president assignments
  getPresidentAssignments: async (user) => {
    await delay(300);

    if (user?.role === "admin") {
      return presidentAssignments;
    }

    if (user?.role === "president") {
      return presidentAssignments.filter(
        (item) =>
          item.email?.toLowerCase() ===
            user.email?.toLowerCase() &&
          String(item.clubId) ===
            String(user.assignedClubId)
      );
    }

    throw new Error(
      "You are not allowed to view president assignments."
    );
  },

  // Assign a president to a society
  assignPresident: async (assignment, user) => {
    await delay(300);

    requireAdmin(user);

    const email = assignment.email.trim().toLowerCase();

    if (
      !assignment.password ||
      assignment.password.length < 6
    ) {
      throw new Error(
        "President password must be at least 6 characters long."
      );
    }

    if (
      !clubs.some(
        (club) => String(club.id) === String(assignment.clubId)
      )
    ) {
      throw new Error("Society not found.");
    }

    const existing = presidentAssignments.find(
      (item) =>
        String(item.clubId) === String(assignment.clubId) ||
        item.email?.toLowerCase() === email
    );

    if (existing) {
      throw new Error(
        "This society already has a president, or this email is already assigned."
      );
    }

    const newAssignment = {
      ...assignment,
      email,
      clubId: String(assignment.clubId),
      id: Date.now(),
    };

    presidentAssignments = [
      ...presidentAssignments,
      newAssignment,
    ];

    saveData("clubsphere_presidents", presidentAssignments);

    return newAssignment;
  },

  // Remove a president assignment
  removePresident: async (id, user) => {
    await delay(300);

    requireAdmin(user);

    const exists = presidentAssignments.some(
      (item) => String(item.id) === String(id)
    );

    if (!exists) {
      throw new Error("President assignment not found.");
    }

    presidentAssignments = presidentAssignments.filter(
      (item) => String(item.id) !== String(id)
    );

    saveData("clubsphere_presidents", presidentAssignments);

    return id;
  },
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
};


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
  { id: 1, name: "Tech Society", category: "Technology", description: "Explore coding, AI and innovation.", icon: "💻", members: 120 },
  { id: 2, name: "Creative Minds", category: "Arts", description: "Express creativity through art and photography.", icon: "🎨", members: 85 },
  { id: 3, name: "Sports Club", category: "Sports", description: "Stay active and compete in sports.", icon: "🏆", members: 150 },
  { id: 4, name: "Debate Society", category: "Education", description: "Develop confidence and communication skills.", icon: "🎤", members: 65 },
  { id: 5, name: "Literary Circle", category: "Literature", description: "Discover books, poetry and writing.", icon: "📚", members: 45 },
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
    description: "Build innovative projects and compete with talented developers.",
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
    description: "Showcase your creativity through amazing photography.",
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
    description: "Compete, support your teams and celebrate sportsmanship.",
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
    description: "Share ideas and demonstrate your public speaking skills.",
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
    description: "Enjoy an engaging afternoon of books and discussions.",
    icon: "📚",
    seats: 30,
  },
];

// Sample registrations
let registrations = [];

// Restore saved data
clubs = loadSavedData("clubsphere_clubs", clubs);
events = loadSavedData("clubsphere_events", events);
registrations = loadSavedData("clubsphere_registrations", registrations);

// Simulated API
export const mockApi = {
  getClubs: async () => {
    await delay(700);
    simulateFailure();
    return clubs;
  },

  getEvents: async () => {
    await delay(700);
    simulateFailure();
    return events;
  },

  getStudents: async () => {
    await delay(700);
    simulateFailure();
    return students;
  },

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
    saveData("clubsphere_registrations", registrations);

    const event = events.find(
      (item) => item.id === registration.eventId
    );

    recordActivity(
      "Event Registration",
      `${registration.studentEmail} registered for ${event?.title || "an event"}.`,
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
      `${registration.studentEmail} cancelled registration for ${event?.title || "an event"}.`,
      "registration"
    );

    return id;
  },

  // Create club
  createClub: async (club) => {
    await delay(700);
    simulateFailure();

    clubs = [...clubs, club];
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
    saveData("clubsphere_events", events);

    recordActivity(
      "Event Deleted",
      `Deleted event: ${event.title}.`,
      "event"
    );

    return id;
  },
};

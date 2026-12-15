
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
// Registrations
let registrations = [];
// Load saved data from browser storage
const loadSavedData = (key, defaultData) => {
  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : defaultData;
  } catch {
    return defaultData;
  }
};

// Save data in browser storage
const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Restore saved events, clubs, and registrations
clubs = loadSavedData("clubsphere_clubs", clubs);
events = loadSavedData("clubsphere_events", events);
registrations = loadSavedData("clubsphere_registrations", []);
// Export simulated API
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
// REGISTER a student for an event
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

  return registration;
},

// CANCEL a student registration
deleteRegistration: async (id) => {
  await delay(700);
  simulateFailure();

  const exists = registrations.some(
    (registration) => registration.id === id
  );

  if (!exists) {
    throw new Error("Registration not found.");
  }

  registrations = registrations.filter(
    (registration) => registration.id !== id
  );

  saveData("clubsphere_registrations", registrations);

  return id;
},
  // CREATE a new club
 createClub: async (club) => {
  await delay(700);
  simulateFailure();
  clubs = [...clubs, club];
  return club;
},

  // UPDATE an existing club
updateClub: async (updatedClub) => {
  await delay(700);
  simulateFailure();

  const exists = clubs.some((club) => club.id === updatedClub.id);

  if (!exists) throw new Error("Society not found.");

  clubs = clubs.map((club) =>
    club.id === updatedClub.id ? updatedClub : club
  );

  return updatedClub;
},

  // DELETE a club
  deleteClub: async (id) => {
    await delay(700);
    simulateFailure();

    const exists = clubs.some((club) => club.id === id);

    if (!exists) {
      throw new Error("Society not found.");
    }

    clubs = clubs.filter((club) => club.id !== id);
    return id;
  },

createEvent: async (event) => {
  await delay(700);
  simulateFailure();
  events = [...events, event];
  saveData("clubsphere_events", events);
  return event;
},
// UPDATE an existing event
updateEvent: async (updatedEvent) => {
  await delay(700);
  simulateFailure();

  const exists = events.some(
    (event) => event.id === updatedEvent.id
  );

  if (!exists) throw new Error("Event not found.");

  events = events.map((event) =>
    event.id === updatedEvent.id ? updatedEvent : event
  );

  saveData("clubsphere_events", events);

  return updatedEvent;
},
  // DELETE an event
 deleteEvent: async (id) => {
  await delay(700);
  simulateFailure();

  const exists = events.some((event) => event.id === id);
  if (!exists) throw new Error("Event not found.");

  events = events.filter((event) => event.id !== id);
  saveData("clubsphere_events", events);
  return id;
},

};


// Simulated API delay
const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Simulate occasional API errors
const simulateFailure = () => {
  if (Math.random() < 0.13) {
    throw new Error("Something went wrong. Please try again.");
  }
};

// Sample clubs
const clubs = [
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
const events = [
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
const registrations = [
  { id: 1, studentId: 1, eventId: 1 },
  { id: 2, studentId: 2, eventId: 2 },
  { id: 3, studentId: 3, eventId: 3 },
  { id: 4, studentId: 4, eventId: 4 },
  { id: 5, studentId: 5, eventId: 5 },
];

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
};

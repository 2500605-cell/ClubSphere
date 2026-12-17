
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Clubs from "./pages/Clubs";
import SocietyDetails from "./pages/SocietyDetails";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Announcements from "./pages/Announcements";
import Profile from "./pages/Profile";
import ManagePresidents from "./pages/ManagePresidents";
import PresidentDashboard from "./pages/PresidentDashboard";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/clubs" element={<Clubs />} />

        <Route
          path="/societies/:clubId"
          element={<SocietyDetails />}
        />

        <Route path="/events" element={<Events />} />

        <Route
          path="/announcements"
          element={<Announcements />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-presidents"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManagePresidents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/president-dashboard"
          element={
            <ProtectedRoute allowedRoles={["president"]}>
              <PresidentDashboard />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;

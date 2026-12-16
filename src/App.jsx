
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Clubs from "./pages/Clubs";
<<<<<<< HEAD
import SocietyDetails from "./pages/SocietyDetails";
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
import Events from "./pages/Events";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentDashboard from "./pages/StudentDashboard";
<<<<<<< HEAD
import Announcements from "./pages/Announcements";
import Profile from "./pages/Profile";
import ManagePresidents from "./pages/ManagePresidents";
import PresidentDashboard from "./pages/PresidentDashboard";
=======
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683

function App() {
  return (
    <Routes>
<<<<<<< HEAD
      <Route path="/login" element={<Login />} />

      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/clubs" element={<Clubs />} />
        <Route path="/societies/:clubId" element={<SocietyDetails />} />
        <Route path="/events" element={<Events />} />
        <Route path="/announcements" element={<Announcements />} />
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
=======
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="clubs" element={<Clubs />} />
        <Route path="events" element={<Events />} />
        <Route path="login" element={<Login />} />

        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
<<<<<<< HEAD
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
=======
          path="student-dashboard"
          element={<StudentDashboard />}
>>>>>>> a1cb751e85392873cae00c2f97b3d14c7bbc8683
        />
      </Route>
    </Routes>
  );
}

export default App;

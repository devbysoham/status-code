import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Jobs from "./pages/Jobs";
import AdminPage from "./pages/Admin";
import DashboardScreen from "./pages/Dashboard";
import SingleCourses from "./pages/singleCourses";
import JobsSingle from "./pages/JobsSingle";

function App() {
  // ✅ Safe localStorage parse
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (e) {
      return null;
    }
  });

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <DashboardScreen user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user}>
              <AdminPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute user={user}>
              <Courses user={user}  />
            </ProtectedRoute>
          }
        />
                <Route path="/courses/:id" element={<SingleCourses />} />

        <Route
          path="/jobs"
          element={
            <ProtectedRoute user={user}>
              <Jobs user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute user={user}>
              <JobsSingle />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

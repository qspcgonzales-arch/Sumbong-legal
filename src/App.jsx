import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Access from "./pages/Access";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardLayout from "./pages/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Students from "./pages/Students";
import Schedule from "./pages/Schedule";
import Analytics from "./pages/Analytics";
import Archive from "./pages/Archive";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Routes>
        {/* 🔹 Public routes (no sidebar) */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/access" element={<Access />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 🔹 Protected/Admin routes (with sidebar) */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/students" element={<Students />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

import React from "react";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;

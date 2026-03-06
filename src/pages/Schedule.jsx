import React, { useState } from "react";
import "./Schedule.css";

const Schedule = () => {
  const [activeFilter, setActiveFilter] = useState("upcoming");
  const [searchTerm, setSearchTerm] = useState("");

  const sessions = {
    upcoming: [
      { student: "Mark Reyes", purpose: "Bullying follow-up", schedule: "Dec 10, 2025 – 2:00 PM", counselor: "Ms. Santos" },
      { student: "Jane Dela Cruz", purpose: "Academic counseling", schedule: "Dec 12, 2025 – 9:00 AM", counselor: "Mr. Ramirez" },
    ],
    previous: [
      { student: "Bryan Santos", purpose: "Misbehavior incident", date: "Dec 3, 2025", status: "Completed" },
      { student: "Alyssa Garcia", purpose: "Personal concerns", date: "Dec 5, 2025", status: "Completed" },
    ],
    concluded: [
      { student: "Carlo Gutierrez", purpose: "Career guidance", completed: "Nov 28, 2025", remarks: "No further sessions required" },
      { student: "Maria Lopez", purpose: "Behavioral improvement monitoring", completed: "Nov 25, 2025", remarks: "Good progress" },
    ],
  };

  const handleFilterClick = (filter) => setActiveFilter(filter);

  const getFilteredSessions = () => {
    if (activeFilter === "all") {
      return [...sessions.upcoming, ...sessions.previous, ...sessions.concluded].filter(
        (s) => s.student.toLowerCase().includes(searchTerm.toLowerCase()) || s.purpose.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } else {
      return sessions[activeFilter].filter(
        (s) => s.student.toLowerCase().includes(searchTerm.toLowerCase()) || s.purpose.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  };

  const filteredSessions = getFilteredSessions();

  return (
    <>
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Hearing Schedule - Legal Counselor</h1>
        <div className="profile">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Admin" className="profile-pic" />
        </div>
      </header>

      <div className="page-container">
        {/* Fixed top controls */}
        <div className="top-controls">
          <input
            type="text"
            className="page-search"
            placeholder="Search scheduled sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="schedule-filter-buttons">
            {["previous", "upcoming", "concluded", "all"].map((filter) => (
              <button
                key={filter}
                className={`schedule-filter-btn ${activeFilter === filter ? "active" : ""}`}
                onClick={() => handleFilterClick(filter)}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable session list */}
        <div className="scrollable-sessions">
          {filteredSessions.length > 0 ? (
            <div className="page-section">
              <h2>{activeFilter === "all" ? "All Sessions" : activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1) + " Sessions"}</h2>

              {filteredSessions.map((s, index) => (
                <div className="task-card" key={index}>
                  <h3>Student: {s.student}</h3>
                  <p><strong>Purpose:</strong> {s.purpose}</p>
                  {s.schedule && <p><strong>Schedule:</strong> {s.schedule}</p>}
                  {s.counselor && <p><strong>Assigned Counselor:</strong> {s.counselor}</p>}
                  {s.date && <p><strong>Date:</strong> {s.date}</p>}
                  {s.status && <p><strong>Status:</strong> {s.status}</p>}
                  {s.completed && <p><strong>Completed On:</strong> {s.completed}</p>}
                  {s.remarks && <p><strong>Final Remarks:</strong> {s.remarks}</p>}
                </div>
              ))}
            </div>
          ) : (
            <p>No sessions found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Schedule;

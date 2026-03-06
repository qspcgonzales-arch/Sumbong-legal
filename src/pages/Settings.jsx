import React, { useState } from "react";
import "./Settings.css";

const Settings = ({ role = "admin" }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Settings sections (admin or counselor)
  const settingsSections = [
    {
      title: "Account Information",
      items: [
        "Full Name",
        "Email Address",
        "Phone Number",
        "Change Password",
        "Profile Picture",
      ],
    },
    {
      title: "App Preferences",
      items: ["Theme (Light/Dark)", "Language", "Default View"],
    },
    {
      title: "Notifications & Alerts",
      items: ["Push Notifications", "Email Notifications", "Reminders"],
    },

    // Role-Specific Blocks
    ...(role === "admin"
      ? [
          {
            title: "Admin Settings",
            items: [
              "User Management",
              "System Settings",
              "Privacy & Security",
              "Customization",
            ],
          },
        ]
      : [
          {
            title: "Counselor Settings",
            items: [
              "Set Availability",
              "Default Session Duration",
              "Privacy Options",
              "Notification Preferences",
            ],
          },
        ]),

    {
      title: "Support & Help",
      items: ["FAQ", "Contact Support", "Report a Bug", "Feedback"],
    },
    {
      title: "About",
      items: ["Version", "Terms of Service", "Privacy Policy"],
    },
  ];

  // Searching system
  const filteredSections = settingsSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="settings-wrapper">

      {/* Top Bar */}
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Settings - Legal Office</h1>
        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin"
            className="profile-pic"
          />
        </div>
      </header>

      {/* Search Bar (Fixed) */}
      <div className="settings-search-container">
        <input
          type="text"
          className="settings-search"
          placeholder="Search settings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Scrollable Content */}
      <div className="settings-content">
        {filteredSections.map((section, index) => (
          <div className="settings-section" key={index}>
            <h2>{section.title}</h2>
            <ul>
              {section.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;

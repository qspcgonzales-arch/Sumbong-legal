import React, { useEffect, useState } from "react";
import "./Archive.css";
import { ALL_OFFENSES, getOffenseCategory } from "../data/offenseCategories";
import { getAuditEvents, logAuditEvent } from "../services/auditLogger";

const Archive = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [auditEvents, setAuditEvents] = useState(() => getAuditEvents(5));

  // Generate archived cases (Case Closed status only)
  const archivedCases = Array.from({ length: 50 }, (_, i) => {
    const offenseType = ALL_OFFENSES[i % ALL_OFFENSES.length];
    const offenseCategory = getOffenseCategory(offenseType);
    const hasPhoto = i % 3 === 0;
    const hasVideo = i % 4 === 0;
    const photoCount = hasPhoto ? Math.floor(Math.random() * 3) + 1 : 0;
    const videoCount = hasVideo ? Math.floor(Math.random() * 2) + 1 : 0;
    
    // Generate sample photo URLs
    const photos = hasPhoto ? Array.from({ length: photoCount }, (_, photoIndex) => ({
      id: `photo-${i}-${photoIndex}`,
      url: `https://picsum.photos/seed/${i}${photoIndex}/800/600`,
      thumbnail: `https://picsum.photos/seed/${i}${photoIndex}/200/150`,
      timestamp: `2025-${10 + (i % 3)}-${String((i % 28) + 1).padStart(2, '0')} ${8 + photoIndex}:${15 + photoIndex * 5}:00`
    })) : [];
    
    // Generate sample video URLs
    const videos = hasVideo ? Array.from({ length: videoCount }, (_, videoIndex) => ({
      id: `video-${i}-${videoIndex}`,
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      thumbnail: `https://picsum.photos/seed/vid${i}${videoIndex}/200/150`,
      duration: `00:${String(15 + videoIndex * 30).padStart(2, '0')}`,
      timestamp: `2025-${10 + (i % 3)}-${String((i % 28) + 1).padStart(2, '0')} ${8 + videoIndex}:${20 + videoIndex * 10}:00`
    })) : [];
    
    return {
      id: `LC-${2024}${String(500 + i).padStart(4, '0')}`,
      lrn: `LRN-${400000 + i}`,
      studentName: `Student ${String.fromCharCode(65 + (i % 26))}. ${['Cruz', 'Reyes', 'Santos', 'Garcia', 'Dela Cruz'][i % 5]}`,
      grade: `Grade ${7 + (i % 6)}`,
      section: String.fromCharCode(65 + (i % 6)),
      offenseType: offenseType,
      offenseCategory: offenseCategory,
      description: `Incident involving ${offenseType.toLowerCase()} reported by school authorities.`,
      dateFiled: `2024-${8 + (i % 4)}-${String((i % 28) + 1).padStart(2, '0')}`,
      dateArchived: `2025-${10 + (i % 3)}-${String((i % 28) + 1).padStart(2, '0')}`,
      status: "Case Closed",
      hasPhoto: hasPhoto,
      hasVideo: hasVideo,
      photoCount: photoCount,
      videoCount: videoCount,
      photos: photos,
      videos: videos,
      geolocation: {
        latitude: (14.5995 + (Math.random() - 0.5) * 0.05).toFixed(6),
        longitude: (121.0794 + (Math.random() - 0.5) * 0.05).toFixed(6),
        location: ['Main Building', 'Gymnasium', 'Cafeteria', 'Library', 'Playground', 'Science Laboratory'][i % 6]
      },
      resolution: [
        'Case resolved with student counseling',
        'Disciplinary action taken',
        'Parent conference completed',
        'Community service assigned',
        'Suspension served'
      ][i % 5]
    };
  });

  useEffect(() => {
    if (!searchQuery.trim()) {
      return;
    }

    const handle = setTimeout(() => {
      logAuditEvent({
        action: "Search",
        entity: "Archive",
        details: `Query: ${searchQuery}`
      });
      setAuditEvents(getAuditEvents(5));
    }, 500);

    return () => clearTimeout(handle);
  }, [searchQuery]);

  const handleViewDetails = (item) => {
    logAuditEvent({
      action: "View Details",
      entity: item.id,
      details: `${item.studentName} | ${item.offenseType}`
    });
    setAuditEvents(getAuditEvents(5));
  };

  // Filter by search
  const filtered = archivedCases.filter((item) => {
    const query = searchQuery.toLowerCase();
    return (
      item.id.toLowerCase().includes(query) ||
      item.lrn.toLowerCase().includes(query) ||
      item.studentName.toLowerCase().includes(query) ||
      item.offenseType.toLowerCase().includes(query) ||
      item.offenseCategory.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.resolution.toLowerCase().includes(query)
    );
  });

  return (
    <div className="main-content">
      {/* Header */}
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Case Archive - Legal Counselor</h1>
        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin"
            className="profile-pic"
          />
        </div>
      </header>

      {/* Search Bar */}
      <div className="archive-search-container">
        <input
          type="text"
          className="archive-search"
          placeholder="Search archived cases by ID, Student Name, Offense Type, or Resolution..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Stats */}
      <div className="archive-stats">
        <div className="stat-box">
          <h3>{archivedCases.length}</h3>
          <p>Total Archived Cases</p>
        </div>
        <div className="stat-box">
          <h3>{archivedCases.filter(c => c.hasPhoto).length}</h3>
          <p>Cases with Photo Evidence</p>
        </div>
        <div className="stat-box">
          <h3>{archivedCases.filter(c => c.hasVideo).length}</h3>
          <p>Cases with Video Evidence</p>
        </div>
      </div>

      {/* Audit Logs */}
      <div className="archive-audit">
        <h3 style={{ marginBottom: "10px", color: "#1e6091" }}>
          Recent Audit Logs
        </h3>
        {auditEvents.length > 0 ? (
          <ul className="audit-list">
            {auditEvents.map((event) => (
              <li key={event.id} className="audit-item">
                <strong>{event.action}</strong> — {event.entity}
                <div className="audit-meta">
                  {new Date(event.timestamp).toLocaleString()} • {event.actor}
                </div>
                {event.details && (
                  <div className="audit-details">{event.details}</div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="audit-empty">No audit logs yet.</div>
        )}
      </div>

      {/* Scrollable Content Area */}
      <div className="archive-content">
        <h3 style={{marginBottom: '15px', color: '#1e6091'}}>
          Showing {filtered.length} archived case(s)
        </h3>
        <table className="archive-table">
          <thead>
            <tr>
              <th>Case ID</th>
              <th>LRN</th>
              <th>Student Name</th>
              <th>Grade-Section</th>
              <th>Offense Type</th>
              <th>Category</th>
              <th>Date Filed</th>
              <th>Date Archived</th>
              <th>Resolution</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.id}</strong></td>
                  <td>{item.lrn}</td>
                  <td>{item.studentName}</td>
                  <td>{item.grade}-{item.section}</td>
                  <td>{item.offenseType}</td>
                  <td>
                    <span className={`category-badge ${item.offenseCategory.toLowerCase()}`}>
                      {item.offenseCategory}
                    </span>
                  </td>
                  <td>{item.dateFiled}</td>
                  <td>{item.dateArchived}</td>
                  <td>{item.resolution}</td>
                  <td>
                    <button
                      className="action-btn view-btn"
                      onClick={() => handleViewDetails(item)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" style={{ textAlign: "center", padding: "20px" }}>
                  No archived cases found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Archive;

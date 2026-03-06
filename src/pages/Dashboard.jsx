import React, { useState, useRef, useEffect } from "react";
import "./Dashboard.css";
import { Link } from "react-router-dom";
import { ALL_OFFENSES, OFFENSE_CATEGORIES, getOffenseCategory } from "../data/offenseCategories";


function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activePopup, setActivePopup] = useState(null);
  const popupRef = useRef(null);
  
  // Modal states
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showReferModal, setShowReferModal] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [selectedAuthority, setSelectedAuthority] = useState("");
  const [referralNotes, setReferralNotes] = useState("");

  // ---------------- Dummy data with Serious/Grave offenses
  const records = Array.from({ length: 50 }, (_, i) => {
    const offenseType = ALL_OFFENSES[i % ALL_OFFENSES.length];
    const offenseCategory = getOffenseCategory(offenseType);
    const hasPhoto = i % 3 === 0;
    const hasVideo = i % 4 === 0;
    const photoCount = hasPhoto ? Math.floor(Math.random() * 3) + 1 : 0;
    const videoCount = hasVideo ? Math.floor(Math.random() * 2) + 1 : 0;
    const schools = ["Antipolo National High School", "San Isidro National High School"];
    const school = schools[i % schools.length];
    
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
      id: `LC-${2025}${String(1000 + i).padStart(4, '0')}`,
      lrn: `LRN-${400000 + i}`,
      studentName: `Student ${String.fromCharCode(65 + (i % 26))}. ${['Cruz', 'Reyes', 'Santos', 'Garcia', 'Dela Cruz'][i % 5]}`,
      grade: `Grade ${7 + (i % 6)}`,
      section: String.fromCharCode(65 + (i % 6)),
      school: school,
      offenseType: offenseType,
      offenseCategory: offenseCategory,
      description: `Incident involving ${offenseType.toLowerCase()} reported by school authorities.`,
      date: `2025-${10 + (i % 3)}-${String((i % 28) + 1).padStart(2, '0')}`,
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
      status:
        i % 5 === 0
          ? "New"
          : i % 5 === 1
          ? "Under Investigation"
          : i % 5 === 2
          ? "Hearing Scheduled"
          : i % 5 === 3
          ? "Pending Resolution"
          : "Case Closed",
    };
  });

  // Filter out closed cases - they go to Archive
  const activeCases = records.filter(record => record.status !== "Case Closed");

  const filteredRecords = activeCases.filter((record) => {
    const query = searchQuery.toLowerCase();
    return (
      record.id.toLowerCase().includes(query) ||
      record.lrn.toLowerCase().includes(query) ||
      record.studentName.toLowerCase().includes(query) ||
      record.offenseType.toLowerCase().includes(query) ||
      record.offenseCategory.toLowerCase().includes(query) ||
      record.description.toLowerCase().includes(query)
    );
  });

  // Close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        !event.target.classList.contains("view-link")
      ) {
        setActivePopup(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Get next working day (skip weekends)
  const getNextWorkingDay = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    
    // If Saturday (6), add 2 days to get to Monday
    // If Sunday (0), add 1 day to get to Monday
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 6) { // Saturday
      date.setDate(date.getDate() + 2);
    } else if (dayOfWeek === 0) { // Sunday
      date.setDate(date.getDate() + 1);
    }
    
    return date.toISOString().split('T')[0];
  };

  // Check if a date is a weekend
  const isWeekend = (dateString) => {
    const date = new Date(dateString);
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
  };

  // Handle Schedule Hearing
  const handleScheduleHearing = (record) => {
    setSelectedCase(record);
    setActivePopup(null);
    setShowScheduleModal(true);
    
    // Set default date to next working day
    setScheduleDate(getNextWorkingDay());
    setScheduleTime("09:00");
  };

  // Handle Generate Report
  const handleGenerateReport = (record) => {
    setSelectedCase(record);
    setActivePopup(null);
    setShowReportModal(true);
  };

  // Handle Update Status
  const handleUpdateStatus = (record) => {
    setSelectedCase(record);
    setActivePopup(null);
    setShowStatusModal(true);
  };

  // Handle Refer Case
  const handleReferCase = (record) => {
    setSelectedCase(record);
    setActivePopup(null);
    setSelectedAuthority("");
    setReferralNotes("");
    setShowReferModal(true);
  };

  // Handle Referral Submission
  const handleReferralSubmit = () => {
    if (!selectedAuthority) {
      alert("Please select an authority to refer the case to.");
      return;
    }

    const authorityNames = {
      pnp: "Philippine National Police (PNP)",
      barangay: "Barangay Office",
      dswd: "Department of Social Welfare and Development (DSWD)"
    };

    alert(`Case ${selectedCase.id} has been successfully referred to ${authorityNames[selectedAuthority]}!\n\nStudent: ${selectedCase.studentName}\nOffense: ${selectedCase.offenseType}\nNotes: ${referralNotes || "N/A"}`);
    setShowReferModal(false);
  };

  // Handle status update submission
  const handleStatusUpdate = (newStatus) => {
    console.log("Updated status:", { caseId: selectedCase.id, newStatus });
    alert(`Case ${selectedCase.id} status changed to: ${newStatus}`);
    setShowStatusModal(false);
  };

  // Handle Download Report
  const handleDownloadReport = () => {
    alert(`Report for Case ${selectedCase.id} has been generated and downloaded!\n\nThe report includes all case details, student information, and current status.`);
  };

  // Handle Print Report
  const handlePrintReport = () => {
    alert(`Preparing to print report for Case ${selectedCase.id}...`);
    window.print();
  };

  // Handle date change with weekend validation
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    if (isWeekend(selectedDate)) {
      alert("Please select a working day (Monday-Friday). Weekends are not available for hearings.");
      return;
    }
    setScheduleDate(selectedDate);
  };

  // Handle Schedule Submit
  const handleScheduleSubmit = () => {
    if (!scheduleDate || !scheduleTime) {
      alert("Please select both date and time for the hearing.");
      return;
    }

    if (isWeekend(scheduleDate)) {
      alert("Please select a working day (Monday-Friday). Weekends are not available for hearings.");
      return;
    }

    const formattedDate = new Date(scheduleDate).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    alert(`Hearing scheduled successfully!\n\nCase: ${selectedCase.id}\nStudent: ${selectedCase.studentName}\nDate: ${formattedDate}\nTime: ${scheduleTime}`);
    setShowScheduleModal(false);
  };

  // Generate time options from 9 AM to 4 PM
  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 9; hour <= 16; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const hourStr = hour.toString().padStart(2, '0');
        const minuteStr = minute.toString().padStart(2, '0');
        times.push(`${hourStr}:${minuteStr}`);
      }
    }
    return times;
  };

  return (
    <div className="main-content">
      {/* Top bar */}
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Legal Counselor Dashboard - DepEd Antipolo City</h1>
        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin"
            className="profile-pic"
          />
        </div>
      </header>

      {/* Search bar */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search by Case ID, LRN, Student Name, Offense Type, or Category"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-bar"
        />
      </div>

      {/* Scrollable content */}
      <div className="scrollable-content">
        {/* Stats cards */}
        <section className="stats-section">

          <Link to="/reports" className="stat-card new-card" style={{ textDecoration: "none" }}>
            <h3>Antipolo NHS</h3>
            <p className="stat-number">
              {activeCases.filter((r) => r.school === "Antipolo National High School").length}
            </p>
            <p className="stat-label">Active Cases</p>
          </Link>

          <Link to="/reports" className="stat-card investigation-card" style={{ textDecoration: "none" }}>
            <h3>San Isidro NHS</h3>
            <p className="stat-number">
              {activeCases.filter((r) => r.school === "San Isidro National High School").length}
            </p>
            <p className="stat-label">Active Cases</p>
          </Link>

          <Link to="/reports?status=new" className="stat-card new-card" style={{ textDecoration: "none" }}>
            <h3>New Cases</h3>
            <p className="stat-number">
              {activeCases.filter((r) => r.status === "New").length}
            </p>
            <p className="stat-label">Pending Review</p>
          </Link>

          <Link to="/reports?status=under-investigation" className="stat-card investigation-card" style={{ textDecoration: "none" }}>
            <h3>Under Investigation</h3>
            <p className="stat-number">
              {activeCases.filter((r) => r.status === "Under Investigation").length}
            </p>
            <p className="stat-label">Active Cases</p>
          </Link>

          <Link to="/reports?category=VIOLENCE" className="stat-card violence-card" style={{ textDecoration: "none" }}>
            <h3>Violence Cases</h3>
            <p className="stat-number">
              {activeCases.filter((r) => r.offenseCategory === "VIOLENCE").length}
            </p>
            <p className="stat-label">Physical Harm</p>
          </Link>

          <Link to="/reports" className="stat-card total-card" style={{ textDecoration: "none" }}>
            <h3>Total Active Cases</h3>
            <p className="stat-number">
              {activeCases.length}
            </p>
            <p className="stat-label">Open Legal Cases</p>
          </Link>

        </section>


        {/* Table */}
        <section className="table-section">
          <h2 style={{ marginLeft: "0", marginBottom: "15px", color: "#1e6091" }}>Recent Active Cases</h2>
          <table className="records-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>School</th>
                <th>LRN</th>
                <th>Student Name</th>
                <th>Grade & Section</th>
                <th>Offense Type</th>
                <th>Category</th>
                <th>Date Filed</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.slice(0, 15).map((record) => (
                <tr key={record.id}>
                  <td><strong>{record.id}</strong></td>
                  <td>{record.school}</td>
                  <td>{record.lrn}</td>
                  <td>{record.studentName}</td>
                  <td>{record.grade}-{record.section}</td>
                  <td>{record.offenseType}</td>
                  <td>
                    <span 
                      className={`category-badge ${record.offenseCategory.toLowerCase()}`}
                      style={{
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "bold"
                      }}
                    >
                      {record.offenseCategory}
                    </span>
                  </td>
                  <td>{record.date}</td>
                  <td>
                    <span className={`status-badge ${record.status.toLowerCase().replace(/ /g, '-')}`}>
                      {record.status}
                    </span>
                  </td>
                  <td style={{ position: "relative" }}>
                    <span
                      className="view-link"
                      onClick={() =>
                        setActivePopup(
                          activePopup === record.id ? null : record.id
                        )
                      }
                    >
                      Actions &gt;
                    </span>

                    {/* Popup menu */}
                    {activePopup === record.id && (
                      <div className="popup-menu" ref={popupRef}>
                        <button onClick={() => handleUpdateStatus(record)}>Update Status</button>
                        <button onClick={() => handleScheduleHearing(record)}>Schedule Hearing</button>
                        <button onClick={() => handleReferCase(record)}>Refer to Authority</button>
                        <button onClick={() => handleGenerateReport(record)}>Generate Report</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", color: "#555", padding: "20px" }}>
                    No matching cases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>

      {/* Schedule Hearing Modal */}
      {showScheduleModal && selectedCase && (
        <div className="modal-overlay" onClick={() => setShowScheduleModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Schedule Hearing</h2>
              <button className="close-btn" onClick={() => setShowScheduleModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="case-info-section">
                <h3 style={{color: '#1e6091', marginBottom: '15px'}}>Case Information</h3>
                <div className="detail-row">
                  <strong>Case ID:</strong> <span>{selectedCase.id}</span>
                </div>
                <div className="detail-row">
                  <strong>Student Name:</strong> <span>{selectedCase.studentName}</span>
                </div>
                <div className="detail-row">
                  <strong>LRN:</strong> <span>{selectedCase.lrn}</span>
                </div>
                <div className="detail-row">
                  <strong>Offense Type:</strong> <span>{selectedCase.offenseType}</span>
                </div>
                <div className="detail-row">
                  <strong>Category:</strong> 
                  <span className={`category-badge ${selectedCase.offenseCategory.toLowerCase()}`}>
                    {selectedCase.offenseCategory}
                  </span>
                </div>
              </div>

              <div className="schedule-section">
                <h3 style={{color: '#1e6091', marginTop: '25px', marginBottom: '15px'}}>
                  Set Hearing Schedule
                </h3>
                
                <div className="form-group">
                  <label>Hearing Date:</label>
                  <input
                    type="date"
                    value={scheduleDate}
                    onChange={handleDateChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="form-input"
                  />
                  <p style={{fontSize: '12px', color: '#666', marginTop: '5px', marginBottom: 0}}>
                    * Only working days (Monday-Friday) are available
                  </p>
                </div>

                <div className="form-group">
                  <label>Hearing Time (9:00 AM - 4:00 PM):</label>
                  <select
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="form-input"
                  >
                    {generateTimeOptions().map(time => {
                      const hour = parseInt(time.split(':')[0]);
                      const minute = time.split(':')[1];
                      const period = hour >= 12 ? 'PM' : 'AM';
                      const displayHour = hour > 12 ? hour - 12 : hour;
                      const displayTime = `${displayHour}:${minute} ${period}`;
                      
                      return (
                        <option key={time} value={time}>
                          {displayTime}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="info-box">
                  <p style={{margin: 0, fontSize: '13px', color: '#666'}}>
                    📅 Hearing sessions are available from 9:00 AM to 4:00 PM on <strong>weekdays only (Monday-Friday)</strong>.
                  </p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowScheduleModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleScheduleSubmit}>Confirm Schedule</button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Report Modal */}
      {showReportModal && selectedCase && (
        <div className="modal-overlay" onClick={() => setShowReportModal(false)}>
          <div className="modal-content report-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Legal Case Report</h2>
              <button className="close-btn" onClick={() => setShowReportModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              {/* Report Header */}
              <div className="report-header">
                <h3 style={{color: '#1e6091', textAlign: 'center', marginBottom: '5px'}}>
                  DepEd Antipolo City
                </h3>
                <p style={{textAlign: 'center', fontSize: '14px', color: '#666', marginBottom: '20px'}}>
                  Legal Counselor's Office - Official Case Report
                </p>
                <div style={{borderBottom: '3px solid #1e6091', marginBottom: '20px'}}></div>
              </div>

              {/* Case Information */}
              <div className="report-section">
                <h4 style={{color: '#1e6091', marginBottom: '15px', fontSize: '16px'}}>
                  📋 Case Information
                </h4>
                <div className="detail-row">
                  <strong>Case ID:</strong> <span>{selectedCase.id}</span>
                </div>
                <div className="detail-row">
                  <strong>Date Filed:</strong> <span>{selectedCase.date}</span>
                </div>
                <div className="detail-row">
                  <strong>Current Status:</strong> 
                  <span className={`status-badge ${selectedCase.status.toLowerCase().replace(/ /g, '-')}`}>
                    {selectedCase.status}
                  </span>
                </div>
              </div>

              {/* Student Information */}
              <div className="report-section">
                <h4 style={{color: '#1e6091', marginBottom: '15px', fontSize: '16px'}}>
                  👤 Student Information
                </h4>
                <div className="detail-row">
                  <strong>Full Name:</strong> <span>{selectedCase.studentName}</span>
                </div>
                <div className="detail-row">
                  <strong>Learner Reference Number:</strong> <span>{selectedCase.lrn}</span>
                </div>
                <div className="detail-row">
                  <strong>Grade Level:</strong> <span>{selectedCase.grade}</span>
                </div>
                <div className="detail-row">
                  <strong>Section:</strong> <span>{selectedCase.section}</span>
                </div>
              </div>

              {/* Offense Details */}
              <div className="report-section">
                <h4 style={{color: '#1e6091', marginBottom: '15px', fontSize: '16px'}}>
                  ⚠️ Offense Details
                </h4>
                <div className="detail-row">
                  <strong>Offense Type:</strong> <span>{selectedCase.offenseType}</span>
                </div>
                <div className="detail-row">
                  <strong>Category:</strong> 
                  <span className={`category-badge ${selectedCase.offenseCategory.toLowerCase()}`}>
                    {selectedCase.offenseCategory}
                  </span>
                </div>
                <div className="detail-row">
                  <strong>Description:</strong> 
                  <span style={{display: 'block', marginTop: '10px', lineHeight: '1.6'}}>
                    {selectedCase.description}
                  </span>
                </div>
              </div>

              {/* Evidence & Location */}
              <div className="report-section">
                <h4 style={{color: '#1e6091', marginBottom: '15px', fontSize: '16px'}}>
                  📍 Evidence & Location
                </h4>
                <div className="detail-row">
                  <strong>Photo Evidence:</strong> 
                  <span>
                    {selectedCase.hasPhoto ? (
                      <span className="evidence-badge has-evidence">
                        ✓ {selectedCase.photoCount} Photo{selectedCase.photoCount > 1 ? 's' : ''} Attached
                      </span>
                    ) : (
                      <span className="evidence-badge no-evidence">No Photos</span>
                    )}
                  </span>
                </div>
                
                {/* Photo Gallery */}
                {selectedCase.hasPhoto && selectedCase.photos.length > 0 && (
                  <div style={{marginTop: '10px', marginBottom: '15px'}}>
                    <div className="media-gallery">
                      {selectedCase.photos.map((photo, index) => (
                        <div key={photo.id} className="media-item">
                          <a href={photo.url} target="_blank" rel="noopener noreferrer">
                            <img src={photo.thumbnail} alt={`Evidence photo ${index + 1}`} className="media-thumbnail" />
                            <div className="media-overlay">
                              <span>📷 View Full Size</span>
                            </div>
                          </a>
                          <p className="media-timestamp">{photo.timestamp}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="detail-row">
                  <strong>Video Evidence:</strong> 
                  <span>
                    {selectedCase.hasVideo ? (
                      <span className="evidence-badge has-evidence">
                        ✓ {selectedCase.videoCount} Video{selectedCase.videoCount > 1 ? 's' : ''} Attached
                      </span>
                    ) : (
                      <span className="evidence-badge no-evidence">No Videos</span>
                    )}
                  </span>
                </div>
                
                {/* Video Gallery */}
                {selectedCase.hasVideo && selectedCase.videos.length > 0 && (
                  <div style={{marginTop: '10px', marginBottom: '15px'}}>
                    <div className="media-gallery">
                      {selectedCase.videos.map((video, index) => (
                        <div key={video.id} className="media-item">
                          <a href={video.url} target="_blank" rel="noopener noreferrer">
                            <div className="video-thumbnail-container">
                              <img src={video.thumbnail} alt={`Evidence video ${index + 1}`} className="media-thumbnail" />
                              <div className="video-play-icon">▶</div>
                            </div>
                            <div className="media-overlay">
                              <span>🎥 Play Video</span>
                            </div>
                          </a>
                          <p className="media-timestamp">{video.timestamp} • {video.duration}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="detail-row">
                  <strong>Location:</strong> 
                  <span>{selectedCase.geolocation.location}</span>
                </div>
                <div className="detail-row">
                  <strong>Coordinates:</strong> 
                  <span>
                    {selectedCase.geolocation.latitude}, {selectedCase.geolocation.longitude}
                    <a 
                      href={`https://www.google.com/maps?q=${selectedCase.geolocation.latitude},${selectedCase.geolocation.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{marginLeft: '10px', color: '#1e6091', textDecoration: 'none', fontSize: '12px'}}
                    >
                      📍 View on Map
                    </a>
                  </span>
                </div>
              </div>

              {/* Report Footer */}
              <div className="report-footer">
                <p style={{fontSize: '12px', color: '#999', textAlign: 'center', marginTop: '30px'}}>
                  This is an official document generated by the DepEd Antipolo City Legal Counselor's Office.
                  <br/>
                  Generated on: {new Date().toLocaleString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowReportModal(false)}>Close</button>
              <button className="btn-print" onClick={handlePrintReport}>
                🖨️ Print Report
              </button>
              <button className="btn-primary" onClick={handleDownloadReport}>
                📥 Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {showStatusModal && selectedCase && (
        <div className="modal-overlay" onClick={() => setShowStatusModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Update Case Status</h2>
              <button className="close-btn" onClick={() => setShowStatusModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>Case ID:</strong> <span>{selectedCase.id}</span>
              </div>
              <div className="detail-row">
                <strong>Student:</strong> <span>{selectedCase.studentName}</span>
              </div>
              <div className="detail-row">
                <strong>Current Status:</strong> 
                <span className={`status-badge ${selectedCase.status.toLowerCase().replace(/ /g, '-')}`}>
                  {selectedCase.status}
                </span>
              </div>
              <div className="form-group" style={{marginTop: '20px'}}>
                <label>Select New Status:</label>
                <div className="status-options">
                  {["New", "Under Investigation", "Hearing Scheduled", "Pending Resolution"].map(status => (
                    <button
                      key={status}
                      className={`status-option-btn ${selectedCase.status === status ? 'current' : ''}`}
                      onClick={() => handleStatusUpdate(status)}
                      disabled={selectedCase.status === status}
                    >
                      {status}
                    </button>
                  ))}
                  <button
                    className="status-option-btn close-case-btn"
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to close case ${selectedCase.id}? This will move it to the Archive.`)) {
                        handleStatusUpdate("Case Closed");
                      }
                    }}
                  >
                    Close Case (Move to Archive)
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowStatusModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Refer Case Modal */}
      {showReferModal && selectedCase && (
        <div className="modal-overlay" onClick={() => setShowReferModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Refer Case to External Authority</h2>
              <button className="close-btn" onClick={() => setShowReferModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="case-info-section">
                <h3 style={{color: '#1e6091', marginBottom: '15px'}}>Case Information</h3>
                <div className="detail-row">
                  <strong>Case ID:</strong> <span>{selectedCase.id}</span>
                </div>
                <div className="detail-row">
                  <strong>Student Name:</strong> <span>{selectedCase.studentName}</span>
                </div>
                <div className="detail-row">
                  <strong>LRN:</strong> <span>{selectedCase.lrn}</span>
                </div>
                <div className="detail-row">
                  <strong>Offense Type:</strong> <span>{selectedCase.offenseType}</span>
                </div>
                <div className="detail-row">
                  <strong>Category:</strong> 
                  <span className={`category-badge ${selectedCase.offenseCategory.toLowerCase()}`}>
                    {selectedCase.offenseCategory}
                  </span>
                </div>
              </div>

              <div className="referral-section">
                <h3 style={{color: '#1e6091', marginTop: '25px', marginBottom: '15px'}}>
                  Select Authority
                </h3>
                
                <div className="form-group">
                  <label>Refer this case to:</label>
                  <div className="authority-options">
                    <div 
                      className={`authority-card ${selectedAuthority === 'pnp' ? 'selected' : ''}`}
                      onClick={() => setSelectedAuthority('pnp')}
                    >
                      <div className="authority-icon">🚔</div>
                      <h4>Philippine National Police</h4>
                      <p>For criminal offenses requiring law enforcement intervention</p>
                    </div>
                    
                    <div 
                      className={`authority-card ${selectedAuthority === 'barangay' ? 'selected' : ''}`}
                      onClick={() => setSelectedAuthority('barangay')}
                    >
                      <div className="authority-icon">🏛️</div>
                      <h4>Barangay Office</h4>
                      <p>For community-level resolution and mediation</p>
                    </div>
                    
                    <div 
                      className={`authority-card ${selectedAuthority === 'dswd' ? 'selected' : ''}`}
                      onClick={() => setSelectedAuthority('dswd')}
                    >
                      <div className="authority-icon">👨‍👩‍👧‍👦</div>
                      <h4>DSWD</h4>
                      <p>For cases involving child welfare and social services</p>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Referral Notes (Optional):</label>
                  <textarea
                    value={referralNotes}
                    onChange={(e) => setReferralNotes(e.target.value)}
                    className="form-input"
                    rows="4"
                    placeholder="Add any additional notes or context for the referral..."
                  />
                </div>

                <div className="info-box">
                  <p style={{margin: 0, fontSize: '13px', color: '#666'}}>
                    ⚠️ This case will be officially referred to the selected authority. A referral document will be generated with all case details.
                  </p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowReferModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleReferralSubmit}>Submit Referral</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

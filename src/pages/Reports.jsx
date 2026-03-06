import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Reports.css";
import { ALL_OFFENSES, OFFENSE_CATEGORIES, getOffenseCategory, getCategoryDisplayName } from "../data/offenseCategories";
import { useOffenseClassifier } from "../services/useClassifier";
import ClassificationResults from "../components/ClassificationResults";

const Reports = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const statusParam = params.get("status");
  const categoryParam = params.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOffenseType, setSelectedOffenseType] = useState("all");
  const [showClassification, setShowClassification] = useState(false);
  const [classificationMode, setClassificationMode] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState("all");
  
  // Use the classifier hook
  const { classifyReport, classifyReports, getClassificationResult, classificationResults } = useOffenseClassifier();
  
  // Modal states
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showReferModal, setShowReferModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [selectedAuthority, setSelectedAuthority] = useState("");
  const [referralNotes, setReferralNotes] = useState("");

  // Generate realistic case data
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
      lrn: `LRN-${400000 + i}`,
      name: `Student ${String.fromCharCode(65 + (i % 26))}. ${['Cruz', 'Reyes', 'Santos', 'Garcia', 'Dela Cruz', 'Lopez', 'Mendoza'][i % 7]}`,
      grade: `Grade ${7 + (i % 6)}`,
      section: String.fromCharCode(65 + (i % 6)),
      school: school,
      id: `LC-${2025}${String(1000 + i).padStart(4, '0')}`,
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

  // Classify reports on component mount
  useEffect(() => {
    if (classificationMode && records.length > 0) {
      classifyReports(records);
    }
  }, [classificationMode, records, classifyReports]);

  // Filter out closed cases - they go to Archive
  const activeCases = records.filter(record => record.status !== "Case Closed");

  // Filter by status
  let filteredRecords = activeCases;
  
  if (statusParam === "new") {
    filteredRecords = filteredRecords.filter((r) => r.status === "New");
  } else if (statusParam === "under-investigation") {
    filteredRecords = filteredRecords.filter((r) => r.status === "Under Investigation");
  } else if (statusParam === "hearing-scheduled") {
    filteredRecords = filteredRecords.filter((r) => r.status === "Hearing Scheduled");
  } else if (statusParam === "pending-resolution") {
    filteredRecords = filteredRecords.filter((r) => r.status === "Pending Resolution");
  }

  // Filter by category
  if (categoryParam) {
    filteredRecords = filteredRecords.filter((r) => r.offenseCategory === categoryParam);
  }

  // Filter by specific offense type
  if (selectedOffenseType !== "all") {
    filteredRecords = filteredRecords.filter((r) => r.offenseType === selectedOffenseType);
  }

  // Filter by school
  if (selectedSchool !== "all") {
    filteredRecords = filteredRecords.filter((r) => r.school === selectedSchool);
  }

  // Apply search filter
  filteredRecords = filteredRecords.filter((record) => {
    const query = searchQuery.toLowerCase();
    return (
      record.lrn.toLowerCase().includes(query) ||
      record.name.toLowerCase().includes(query) ||
      record.grade.toLowerCase().includes(query) ||
      record.section.toLowerCase().includes(query) ||
      record.id.toLowerCase().includes(query) ||
      record.offenseType.toLowerCase().includes(query) ||
      record.offenseCategory.toLowerCase().includes(query) ||
      record.description.toLowerCase().includes(query)
    );
  });

  // Change URL when clicking filter buttons
  const handleFilterClick = (type, value) => {
    const newParams = new URLSearchParams(location.search);
    if (value) {
      newParams.set(type, value);
    } else {
      newParams.delete(type);
    }
    navigate(`/reports?${newParams.toString()}`);
  };

  // Handle view modal
  const handleView = (record) => {
    setSelectedRecord(record);
    setShowViewModal(true);
  };

  // Handle edit modal
  const handleEdit = (record) => {
    setSelectedRecord(record);
    setEditFormData({
      offenseType: record.offenseType,
      description: record.description,
      date: record.date,
    });
    setShowEditModal(true);
  };

  // Handle status update modal
  const handleStatusClick = (record) => {
    setSelectedRecord(record);
    setShowStatusModal(true);
  };

  // Handle form submission
  const handleEditSubmit = () => {
    console.log("Updated record:", { ...selectedRecord, ...editFormData });
    alert(`Case ${selectedRecord.id} has been updated successfully!`);
    setShowEditModal(false);
  };

  // Handle status update
  const handleStatusUpdate = (newStatus) => {
    console.log("Updated status:", { caseId: selectedRecord.id, newStatus });
    alert(`Case ${selectedRecord.id} status changed to: ${newStatus}`);
    setShowStatusModal(false);
  };

  // Handle Refer Case
  const handleReferCase = (record) => {
    setSelectedRecord(record);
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

    alert(`Case ${selectedRecord.id} has been successfully referred to ${authorityNames[selectedAuthority]}!\n\nStudent: ${selectedRecord.name}\nOffense: ${selectedRecord.offenseType}\nNotes: ${referralNotes || "N/A"}`);
    setShowReferModal(false);
  };

  return (
    <div className="main-content">
      {/* Header */}
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Legal Case Reports - DepEd Antipolo City</h1>
        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Legal Counselor"
            className="profile-pic"
          />
        </div>
      </header>

      {/* Search Bar */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search by LRN, Name, Case ID, Offense Type, Category, or Description"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-bar"
        />
        <button 
          className={`classification-toggle-btn ${classificationMode ? 'active' : ''}`}
          onClick={() => {
            setClassificationMode(!classificationMode);
            if (!classificationMode) {
              classifyReports(records);
            }
          }}
          title="Toggle Naive Bayes Classification Analysis"
        >
          🤖 ML Classification {classificationMode ? '✓' : ''}
        </button>
      </div>

      {/* Category Filter Buttons */}
      <div className="filter-section">
        <h3 style={{ marginBottom: "10px", color: "#1e6091" }}>Filter by Offense Category:</h3>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${!categoryParam ? "active" : ""}`}
            onClick={() => handleFilterClick("category", null)}
          >
            All Categories
          </button>
          {Object.keys(OFFENSE_CATEGORIES).map((category) => (
            <button
              key={category}
              className={`filter-btn category-${category.toLowerCase()} ${categoryParam === category ? "active" : ""}`}
              onClick={() => handleFilterClick("category", category)}
            >
              {getCategoryDisplayName(category)}
            </button>
          ))}
        </div>
      </div>

      {/* Status Filter Buttons */}
      <div className="filter-section">
        <h3 style={{ marginBottom: "10px", color: "#1e6091" }}>Filter by Status:</h3>
        <div className="filter-buttons">
          {[
            { key: null, label: "All Active Cases" },
            { key: "new", label: "New" },
            { key: "under-investigation", label: "Under Investigation" },
            { key: "hearing-scheduled", label: "Hearing Scheduled" },
            { key: "pending-resolution", label: "Pending Resolution" },
          ].map(({ key, label }) => (
            <button
              key={key || "all"}
              className={`filter-btn ${statusParam === key || (!statusParam && !key) ? "active" : ""}`}
              onClick={() => handleFilterClick("status", key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Offense Type Dropdown */}
      <div className="filter-section">
        <h3 style={{ marginBottom: "10px", color: "#1e6091" }}>Filter by School:</h3>
        <select 
          value={selectedSchool}
          onChange={(e) => setSelectedSchool(e.target.value)}
          className="offense-dropdown"
        >
          <option value="all">All Schools</option>
          <option value="Antipolo National High School">Antipolo National High School</option>
          <option value="San Isidro National High School">San Isidro National High School</option>
        </select>
      </div>

      {/* Offense Type Dropdown */}
      <div className="filter-section">
        <h3 style={{ marginBottom: "10px", color: "#1e6091" }}>Filter by Specific Offense:</h3>
        <select 
          value={selectedOffenseType}
          onChange={(e) => setSelectedOffenseType(e.target.value)}
          className="offense-dropdown"
        >
          <option value="all">All Offense Types</option>
          {Object.entries(OFFENSE_CATEGORIES).map(([category, offenses]) => (
            <optgroup key={category} label={getCategoryDisplayName(category)}>
              {offenses.map(offense => (
                <option key={offense} value={offense}>{offense}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* Table */}
      <section className="table-section">
        <div style={{ marginBottom: "15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ color: "#1e6091" }}>
            Showing {filteredRecords.length} case(s)
          </h3>
        </div>
        <table className="records-table">
          <thead>
            <tr>
              <th>Case ID</th>
              <th>School</th>
              <th>LRN</th>
              <th>Student Name</th>
              <th>Grade-Section</th>
              <th>Offense Type</th>
              <th>Category</th>
              <th>Date Filed</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td><strong>{record.id}</strong></td>
                  <td>{record.school}</td>
                  <td>{record.lrn}</td>
                  <td>{record.name}</td>
                  <td>{record.grade}-{record.section}</td>
                  <td>{record.offenseType}</td>
                  <td>
                    <span 
                      className={`category-badge ${record.offenseCategory.toLowerCase()}`}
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
                  <td>
                    <button className="action-btn view-btn" onClick={() => handleView(record)}>View</button>
                    <button className="action-btn edit-btn" onClick={() => handleEdit(record)}>Edit</button>
                    <button className="action-btn status-btn" onClick={() => handleStatusClick(record)}>Update Status</button>
                    <button className="action-btn refer-btn" onClick={() => handleReferCase(record)}>Refer</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" style={{ textAlign: "center", padding: "20px", color: "#666" }}>
                  No matching cases found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* View Modal */}
      {showViewModal && selectedRecord && (
        <div className="modal-overlay" onClick={() => setShowViewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Case Details</h2>
              <button className="close-btn" onClick={() => setShowViewModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>Case ID:</strong> <span>{selectedRecord.id}</span>
              </div>
              <div className="detail-row">
                <strong>School:</strong> <span>{selectedRecord.school}</span>
              </div>
              <div className="detail-row">
                <strong>LRN:</strong> <span>{selectedRecord.lrn}</span>
              </div>
              <div className="detail-row">
                <strong>Student Name:</strong> <span>{selectedRecord.name}</span>
              </div>
              <div className="detail-row">
                <strong>Grade-Section:</strong> <span>{selectedRecord.grade}-{selectedRecord.section}</span>
              </div>
              <div className="detail-row">
                <strong>Offense Type:</strong> <span>{selectedRecord.offenseType}</span>
              </div>
              <div className="detail-row">
                <strong>Category:</strong> 
                <span className={`category-badge ${selectedRecord.offenseCategory.toLowerCase()}`}>
                  {selectedRecord.offenseCategory}
                </span>
              </div>
              <div className="detail-row">
                <strong>Description:</strong> <span>{selectedRecord.description}</span>
              </div>
              <div className="detail-row">
                <strong>Date Filed:</strong> <span>{selectedRecord.date}</span>
              </div>
              <div className="detail-row">
                <strong>Status:</strong> 
                <span className={`status-badge ${selectedRecord.status.toLowerCase().replace(/ /g, '-')}`}>
                  {selectedRecord.status}
                </span>
              </div>
              <div className="detail-row" style={{borderTop: '2px solid #f0f0f0', paddingTop: '15px', marginTop: '15px'}}>
                <strong>Photo Evidence:</strong> 
                <span>
                  {selectedRecord.hasPhoto ? (
                    <span className="evidence-badge has-evidence">
                      ✓ {selectedRecord.photoCount} Photo{selectedRecord.photoCount > 1 ? 's' : ''} Attached
                    </span>
                  ) : (
                    <span className="evidence-badge no-evidence">No Photos</span>
                  )}
                </span>
              </div>
              
              {/* Photo Gallery */}
              {selectedRecord.hasPhoto && selectedRecord.photos.length > 0 && (
                <div style={{marginTop: '10px', marginBottom: '15px', marginLeft: '0'}}>
                  <div className="media-gallery">
                    {selectedRecord.photos.map((photo, index) => (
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
                  {selectedRecord.hasVideo ? (
                    <span className="evidence-badge has-evidence">
                      ✓ {selectedRecord.videoCount} Video{selectedRecord.videoCount > 1 ? 's' : ''} Attached
                    </span>
                  ) : (
                    <span className="evidence-badge no-evidence">No Videos</span>
                  )}
                </span>
              </div>
              
              {/* Video Gallery */}
              {selectedRecord.hasVideo && selectedRecord.videos.length > 0 && (
                <div style={{marginTop: '10px', marginBottom: '15px', marginLeft: '0'}}>
                  <div className="media-gallery">
                    {selectedRecord.videos.map((video, index) => (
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
                <span>{selectedRecord.geolocation.location}</span>
              </div>
              <div className="detail-row">
                <strong>Coordinates:</strong> 
                <span>
                  {selectedRecord.geolocation.latitude}, {selectedRecord.geolocation.longitude}
                  <a 
                    href={`https://www.google.com/maps?q=${selectedRecord.geolocation.latitude},${selectedRecord.geolocation.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{marginLeft: '10px', color: '#1e6091', textDecoration: 'none', fontSize: '12px'}}
                  >
                    📍 View on Map
                  </a>
                </span>
              </div>
              
              {/* Classification Results */}
              {classificationResults[selectedRecord.id] && (
                <ClassificationResults 
                  classification={classificationResults[selectedRecord.id]}
                  report={selectedRecord}
                />
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowViewModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedRecord && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Case - {selectedRecord.id}</h2>
              <button className="close-btn" onClick={() => setShowEditModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Offense Type:</label>
                <select 
                  value={editFormData.offenseType}
                  onChange={(e) => setEditFormData({...editFormData, offenseType: e.target.value})}
                  className="form-input"
                >
                  {ALL_OFFENSES.map(offense => (
                    <option key={offense} value={offense}>{offense}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({...editFormData, description: e.target.value})}
                  className="form-input"
                  rows="4"
                />
              </div>
              <div className="form-group">
                <label>Date Filed:</label>
                <input
                  type="date"
                  value={editFormData.date}
                  onChange={(e) => setEditFormData({...editFormData, date: e.target.value})}
                  className="form-input"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowEditModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleEditSubmit}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {showStatusModal && selectedRecord && (
        <div className="modal-overlay" onClick={() => setShowStatusModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Update Case Status</h2>
              <button className="close-btn" onClick={() => setShowStatusModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>Case ID:</strong> <span>{selectedRecord.id}</span>
              </div>
              <div className="detail-row">
                <strong>Student:</strong> <span>{selectedRecord.name}</span>
              </div>
              <div className="detail-row">
                <strong>Current Status:</strong> 
                <span className={`status-badge ${selectedRecord.status.toLowerCase().replace(/ /g, '-')}`}>
                  {selectedRecord.status}
                </span>
              </div>
              <div className="form-group" style={{marginTop: '20px'}}>
                <label>Select New Status:</label>
                <div className="status-options">
                  {["New", "Under Investigation", "Hearing Scheduled", "Pending Resolution"].map(status => (
                    <button
                      key={status}
                      className={`status-option-btn ${selectedRecord.status === status ? 'current' : ''}`}
                      onClick={() => handleStatusUpdate(status)}
                      disabled={selectedRecord.status === status}
                    >
                      {status}
                    </button>
                  ))}
                  <button
                    className="status-option-btn close-case-btn"
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to close case ${selectedRecord.id}? This will move it to the Archive.`)) {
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
      {showReferModal && selectedRecord && (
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
                  <strong>Case ID:</strong> <span>{selectedRecord.id}</span>
                </div>
                <div className="detail-row">
                  <strong>Student Name:</strong> <span>{selectedRecord.name}</span>
                </div>
                <div className="detail-row">
                  <strong>LRN:</strong> <span>{selectedRecord.lrn}</span>
                </div>
                <div className="detail-row">
                  <strong>Offense Type:</strong> <span>{selectedRecord.offenseType}</span>
                </div>
                <div className="detail-row">
                  <strong>Category:</strong> 
                  <span className={`category-badge ${selectedRecord.offenseCategory.toLowerCase()}`}>
                    {selectedRecord.offenseCategory}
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
};

export default Reports;

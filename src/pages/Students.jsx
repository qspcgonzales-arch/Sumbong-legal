import React, { useState } from "react";
import "./Students.css";
import { ALL_OFFENSES, getOffenseCategory } from "../data/offenseCategories";

const Students = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, with-record, no-record
  
  // Modal states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Generate student data with offense records
  const students = Array.from({ length: 50 }, (_, i) => {
    const hasRecord = i % 3 === 0;
    const offenseType = hasRecord ? ALL_OFFENSES[i % ALL_OFFENSES.length] : null;
    const offenseCategory = hasRecord ? getOffenseCategory(offenseType) : null;
    
    return {
      lrn: `LRN-${400000 + i}`,
      name: `${['Juan', 'Maria', 'Jose', 'Ana', 'Pedro', 'Sofia', 'Miguel', 'Isabel'][i % 8]} ${['Cruz', 'Reyes', 'Santos', 'Garcia', 'Lopez', 'Mendoza'][i % 6]}`,
      grade: `Grade ${7 + (i % 6)}`,
      section: String.fromCharCode(65 + (i % 6)),
      hasRecord: hasRecord,
      offenseType: offenseType,
      offenseCategory: offenseCategory,
      caseCount: hasRecord ? Math.floor(Math.random() * 3) + 1 : 0,
      latestCaseDate: hasRecord ? `2025-${10 + (i % 3)}-${String((i % 28) + 1).padStart(2, '0')}` : null,
    };
  });
  // Handle view profile modal
  const handleViewProfile = (student) => {
    setSelectedStudent(student);
    setShowProfileModal(true);
  };
  let filteredStudents = students;

  // Filter by record status
  if (filterStatus === "with-record") {
    filteredStudents = filteredStudents.filter(s => s.hasRecord);
  } else if (filterStatus === "no-record") {
    filteredStudents = filteredStudents.filter(s => !s.hasRecord);
  }

  // Filter by search query
  filteredStudents = filteredStudents.filter((student) => {
    const query = searchQuery.toLowerCase();
    return (
      student.lrn.toLowerCase().includes(query) ||
      student.name.toLowerCase().includes(query) ||
      student.grade.toLowerCase().includes(query) ||
      student.section.toLowerCase().includes(query) ||
      (student.offenseType && student.offenseType.toLowerCase().includes(query)) ||
      (student.offenseCategory && student.offenseCategory.toLowerCase().includes(query))
    );
  });

  return (
    <>
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Student Records - Legal Counselor</h1>
        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin"
            className="profile-pic"
          />
        </div>
      </header>


      {/* Scrollable content */}
      <div className="students-container">
        {/* Filter buttons */}
        <div className="students-filter">
          <button 
            className={`filter-btn ${filterStatus === "all" ? "active" : ""}`}
            onClick={() => setFilterStatus("all")}
          >
            All Students ({students.length})
          </button>
          <button 
            className={`filter-btn ${filterStatus === "with-record" ? "active" : ""}`}
            onClick={() => setFilterStatus("with-record")}
          >
            With Legal Records ({students.filter(s => s.hasRecord).length})
          </button>
          <button 
            className={`filter-btn ${filterStatus === "no-record" ? "active" : ""}`}
            onClick={() => setFilterStatus("no-record")}
          >
            No Records ({students.filter(s => !s.hasRecord).length})
          </button>
        </div>

        {/* Search bar */}
        <div className="students-search">
          <input
            type="text"
            placeholder="Search by LRN, Name, Grade, or Section"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="students-table-container">
          <table className="students-table">
            <thead>
              <tr>
                <th>LRN</th>
                <th>Name</th>
                <th>Grade</th>
                <th>Section</th>
                <th>Legal Status</th>
                <th>Case Count</th>
                <th>Latest Offense</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.lrn}>
                    <td><strong>{student.lrn}</strong></td>
                    <td>{student.name}</td>
                    <td>{student.grade}</td>
                    <td>{student.section}</td>
                    <td>
                      <span
                        className={`status-dot ${
                          student.hasRecord ? "has-record" : "no-record"
                        }`}
                      ></span>
                      {student.hasRecord ? "Has Legal Record" : "No Record"}
                    </td>
                    <td>{student.caseCount || "-"}</td>
                    <td>{student.offenseType || "-"}</td>
                    <td>
                      {student.offenseCategory ? (
                        <span 
                          className={`category-badge ${student.offenseCategory.toLowerCase()}`}
                        >
                          {student.offenseCategory}
                        </span>
                      ) : "-"}
                    </td>
                    <td>
                      <button className="action-btn view-btn" onClick={() => handleViewProfile(student)}>View Profile</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="no-data">
                    No matching students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Profile Modal */}
      {showProfileModal && selectedStudent && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Student Profile</h2>
              <button className="close-btn" onClick={() => setShowProfileModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="profile-section">
                <div className="profile-avatar">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png" 
                    alt="Student Avatar" 
                    style={{width: '100px', height: '100px', borderRadius: '50%'}}
                  />
                </div>
                <h3 style={{textAlign: 'center', color: '#1e6091', marginTop: '15px'}}>
                  {selectedStudent.name}
                </h3>
              </div>
              
              <div className="detail-row">
                <strong>LRN:</strong> <span>{selectedStudent.lrn}</span>
              </div>
              <div className="detail-row">
                <strong>Grade:</strong> <span>{selectedStudent.grade}</span>
              </div>
              <div className="detail-row">
                <strong>Section:</strong> <span>{selectedStudent.section}</span>
              </div>
              <div className="detail-row">
                <strong>Legal Status:</strong> 
                <span>
                  <span
                    className={`status-dot ${
                      selectedStudent.hasRecord ? "has-record" : "no-record"
                    }`}
                    style={{marginRight: '8px'}}
                  ></span>
                  {selectedStudent.hasRecord ? "Has Legal Record" : "No Record"}
                </span>
              </div>
              
              {selectedStudent.hasRecord && (
                <>
                  <div className="detail-row">
                    <strong>Total Cases:</strong> <span>{selectedStudent.caseCount}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Latest Offense:</strong> <span>{selectedStudent.offenseType}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Category:</strong> 
                    <span className={`category-badge ${selectedStudent.offenseCategory.toLowerCase()}`}>
                      {selectedStudent.offenseCategory}
                    </span>
                  </div>
                  <div className="detail-row">
                    <strong>Latest Case Date:</strong> <span>{selectedStudent.latestCaseDate}</span>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              {selectedStudent.hasRecord && (
                <button className="btn-primary" onClick={() => {
                  setShowProfileModal(false);
                  alert(`Viewing full case history for ${selectedStudent.name}`);
                }}>
                  View Full Case History
                </button>
              )}
              <button className="btn-secondary" onClick={() => setShowProfileModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Students;

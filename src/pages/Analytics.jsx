import "./Analytics.css";
import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { ALL_OFFENSES, OFFENSE_CATEGORIES, getOffenseCategory, getCategoryDisplayName } from "../data/offenseCategories";

export default function Analytics() {
  const [filterCategory, setFilterCategory] = useState("all"); // all or specific category
  const [selectedOffense, setSelectedOffense] = useState("all");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [timeRange, setTimeRange] = useState("month"); // week, month, quarter

  // Generate comprehensive case data for analytics
  const generateCaseData = () => {
    const cases = [];
    const months = ["October", "November", "December"];
    const grades = [7, 8, 9, 10, 11, 12];
    
    for (let i = 0; i < 150; i++) {
      const offense = ALL_OFFENSES[i % ALL_OFFENSES.length];
      const offenseCategory = getOffenseCategory(offense);
      const month = months[i % 3];
      const monthNum = 10 + (i % 3);
      const day = (i % 28) + 1;
      const grade = grades[i % 6];
      
      cases.push({
        id: `LC-2025${String(1000 + i).padStart(4, '0')}`,
        offense: offense,
        category: offenseCategory,
        month: month,
        monthNum: monthNum,
        day: day,
        date: `2025-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        grade: grade,
        status: ["New", "Under Investigation", "Hearing Scheduled", "Pending Resolution", "Case Closed"][i % 5],
      });
    }
    return cases;
  };

  const allCases = useMemo(() => generateCaseData(), []);

  // Filter cases based on selected filters
  const filteredCases = useMemo(() => {
    let filtered = allCases;

    if (filterCategory !== "all") {
      filtered = filtered.filter(c => c.category === filterCategory);
    }

    if (selectedOffense !== "all") {
      filtered = filtered.filter(c => c.offense === selectedOffense);
    }

    if (selectedGrade !== "all") {
      filtered = filtered.filter(c => c.grade === parseInt(selectedGrade));
    }

    return filtered;
  }, [allCases, filterCategory, selectedOffense, selectedGrade]);

  // Time series data
  const timeSeriesData = useMemo(() => {
    const grouped = {};
    filteredCases.forEach(c => {
      const key = timeRange === "week" ? `${c.month} ${Math.ceil(c.day / 7)}` : c.month;
      if (!grouped[key]) {
        grouped[key] = { date: key, total: 0 };
      }
      grouped[key].total++;
    });
    return Object.values(grouped);
  }, [filteredCases, timeRange]);

  // Offense type distribution
  const offenseDistribution = useMemo(() => {
    const grouped = {};
    filteredCases.forEach(c => {
      if (!grouped[c.offense]) {
        grouped[c.offense] = { offense: c.offense, count: 0, category: c.category };
      }
      grouped[c.offense].count++;
    });
    return Object.values(grouped).sort((a, b) => b.count - a.count);
  }, [filteredCases]);

  // Grade distribution
  const gradeDistribution = useMemo(() => {
    const grouped = {};
    filteredCases.forEach(c => {
      const grade = `Grade ${c.grade}`;
      if (!grouped[grade]) {
        grouped[grade] = { grade: grade, total: 0 };
      }
      grouped[grade].total++;
    });
    return Object.values(grouped).sort((a, b) => {
      const gradeA = parseInt(a.grade.split(' ')[1]);
      const gradeB = parseInt(b.grade.split(' ')[1]);
      return gradeA - gradeB;
    });
  }, [filteredCases]);

  // Category distribution
  const categoryData = useMemo(() => {
    const categories = {};
    filteredCases.forEach(c => {
      const categoryName = getCategoryDisplayName(c.category);
      categories[categoryName] = (categories[categoryName] || 0) + 1;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [filteredCases]);

  // Status distribution
  const statusData = useMemo(() => {
    const statuses = {};
    filteredCases.forEach(c => {
      statuses[c.status] = (statuses[c.status] || 0) + 1;
    });
    return Object.entries(statuses).map(([name, value]) => ({ name, value }));
  }, [filteredCases]);

  const statusColors = {
    "New": "#007BFF",
    "Under Investigation": "#FF8C00",
    "Hearing Scheduled": "#7B1FA2",
    "Pending Resolution": "#F57F17",
    "Case Closed": "#388E3C",
  };

  const categoryColors = {
    "Violence & Physical Harm": "#DC143C",
    "Sexual Offenses": "#8B0000",
    "Bullying & Intimidation": "#FF8C00",
    "Drug-Related": "#9C27B0",
    "Weapons Possession": "#D32F2F",
    "Property Crimes": "#F57C00",
    "Abuse & Hazing": "#C62828",
    "Criminal Activity": "#212121",
    "Other Offenses": "#757575",
  };

  const stats = [
    { label: "Total Cases", value: filteredCases.length },
    { label: "This Month", value: filteredCases.filter(c => c.month === "December").length },
    { label: "Under Investigation", value: filteredCases.filter(c => c.status === "Under Investigation").length },
    { label: "Resolved", value: filteredCases.filter(c => c.status === "Case Closed").length },
  ];

  return (
    <>
      <header
        className="topbar"
        style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}
      >
        <h1>Legal Analytics - DepEd Antipolo</h1>
        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin"
            className="profile-pic"
          />
        </div>
      </header>

      <div className="analytics-page">
        {/* Filter Controls */}
        <div className="analytics-filters">
          <div className="filter-group">
            <label>Offense Category:</label>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filterCategory === "all" ? "active" : ""}`}
                onClick={() => setFilterCategory("all")}
              >
                All Categories
              </button>
              {Object.keys(OFFENSE_CATEGORIES).map((category) => (
                <button
                  key={category}
                  className={`filter-btn category-${category.toLowerCase()} ${filterCategory === category ? "active" : ""}`}
                  onClick={() => setFilterCategory(category)}
                >
                  {getCategoryDisplayName(category)}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Offense Type:</label>
            <select 
              value={selectedOffense}
              onChange={(e) => setSelectedOffense(e.target.value)}
              className="analytics-select"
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

          <div className="filter-group">
            <label>Grade Level:</label>
            <select 
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="analytics-select"
            >
              <option value="all">All Grades</option>
              <option value="7">Grade 7</option>
              <option value="8">Grade 8</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Time Range:</label>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="analytics-select"
            >
              <option value="week">Weekly</option>
              <option value="month">Monthly</option>
              <option value="quarter">Quarterly</option>
            </select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-row">
          {stats.map((stat, index) => (
            <div className="stats-card" key={index}>
              <p className="stat-label">{stat.label}</p>
              <h2 className="stat-value">{stat.value}</h2>
            </div>
          ))}
        </div>

        {/* Charts Row 1: Time Trends */}
        <div className="charts-row">
          {/* Time Series Chart */}
          <div className="chart-card wide">
            <h3>Case Trends Over Time</h3>
            <p>Number of cases reported ({timeRange === "week" ? "weekly" : timeRange === "month" ? "monthly" : "quarterly"})</p>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="total" stroke="#1e6091" strokeWidth={3} name="Total Cases" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2: Distribution */}
        <div className="charts-row">
          {/* Category Pie Chart */}
          <div className="chart-card">
            <h3>Cases by Offense Category</h3>
            <p>Distribution across offense categories</p>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={categoryColors[entry.name] || "#666"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Status Distribution */}
          <div className="chart-card">
            <h3>Cases by Status</h3>
            <p>Current status distribution</p>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  label
                >
                  {statusData.map((entry, index) => (
                    <Cell key={index} fill={statusColors[entry.name] || "#666"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 3: Grade & Offense Distribution */}
        <div className="charts-row">
          {/* Grade Level Bar Chart */}
          <div className="chart-card">
            <h3>Cases by Grade Level</h3>
            <p>Distribution across grade levels</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#1e6091" name="Total Cases" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top Offense Types */}
          <div className="chart-card">
            <h3>Top 10 Offense Types</h3>
            <p>Most common violations</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={offenseDistribution.slice(0, 10)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="offense" width={150} />
                <Tooltip />
                <Bar dataKey="count" fill="#1e6091" name="Cases" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Section */}
        <div className="analytics-summary">
          <h3>Analytics Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <strong>Most Common Offense:</strong>
              <span>{offenseDistribution[0]?.offense || "N/A"} ({offenseDistribution[0]?.count || 0} cases)</span>
            </div>
            <div className="summary-item">
              <strong>Grade with Most Cases:</strong>
              <span>{gradeDistribution.sort((a, b) => b.total - a.total)[0]?.grade || "N/A"}</span>
            </div>
            <div className="summary-item">
              <strong>Active Filters:</strong>
              <span>
                {filterCategory !== "all" && getCategoryDisplayName(filterCategory)}
                {selectedOffense !== "all" && ` | ${selectedOffense}`}
                {selectedGrade !== "all" && ` | Grade ${selectedGrade}`}
                {filterCategory === "all" && selectedOffense === "all" && selectedGrade === "all" && "None"}
              </span>
            </div>
            <div className="summary-item">
              <strong>Data Range:</strong>
              <span>
                {timeRange === 'week' && 'Last 7 Days'}
                {timeRange === 'month' && 'Last 30 Days'}
                {timeRange === 'year' && 'Last 12 Months'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

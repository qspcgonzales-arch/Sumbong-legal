import { NavLink } from "react-router-dom";
import { FaHome, FaChartBar, FaUser, FaCalendar, FaChartPie, FaArchive, FaCog } from "react-icons/fa";
import logo from "../assets/dashboard_logo.png";
import "../pages/Dashboard.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={logo} alt="Logo" className="logo-img" />
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaHome className="menu-icon" /> Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/reports"
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaChartBar className="menu-icon" /> Reports
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/students"
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaUser className="menu-icon" /> Students
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/schedule"
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaCalendar className="menu-icon" /> Schedule
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/analytics"
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaChartPie className="menu-icon" /> Analytics
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/archive"
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaArchive className="menu-icon" /> Archive
          </NavLink>
        </li>

        <li className="logout">
          <NavLink
            to="/settings"
            className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
          >
            <FaCog className="menu-icon" /> Settings
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;

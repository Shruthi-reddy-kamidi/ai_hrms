import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserCog,
  FaClipboardList,
  FaClock,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUserCircle,
  FaBell,
  FaChartBar,
  FaCog,
  FaCalendarAlt,
  FaEnvelope,
} from "react-icons/fa";
import "./DashboardLayout.css";

const DashboardLayout = ({ role, children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showNotificationDropdown, setShowNotificationDropdown] =
    useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setSidebarOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getMenuItems = () => {
    const menuItems = {
      superadmin: [
        {
          path: "/super_admin_db/dashboard",
          icon: <FaHome />,
          label: "Dashboard",
        },
        {
          path: "/super_admin_db/organizations",
          icon: <FaChartBar />,
          label: "Organizations",
        },
        {
          path: "/super_admin_db/admins",
          icon: <FaUserCog />,
          label: "Admins",
        },
        {
          path: "/super_admin_db/settings",
          icon: <FaCog />,
          label: "Settings",
        },
      ],
      admin: [
        { path: "/admin_db/dashboard", icon: <FaHome />, label: "Dashboard" },
        { path: "/admin_db/employees", icon: <FaUsers />, label: "Employees" },
        {
          path: "/admin_db/attendance",
          icon: <FaClock />,
          label: "Attendance",
        },
        {
          path: "/admin_db/schedule",
          icon: <FaCalendarAlt />,
          label: "Schedule",
        },
        { path: "/admin_db/settings", icon: <FaCog />, label: "Settings" },
      ],
      employee: [
        {
          path: "/employee_db/dashboard",
          icon: <FaHome />,
          label: "Dashboard",
        },
        {
          path: "/employee_db/attendance",
          icon: <FaClock />,
          label: "Attendance",
        },
        {
          path: "/employee_db/tasks",
          icon: <FaClipboardList />,
          label: "Tasks",
        },
        {
          path: "/employee_db/messages",
          icon: <FaEnvelope />,
          label: "Messages",
        },
        {
          path: "/employee_db/profile",
          icon: <FaUserCircle />,
          label: "Profile",
        },
      ],
    };
    return menuItems[role] || [];
  };

  const handleLogout = () => {
    localStorage.removeItem("hrms_logged_in");
    localStorage.removeItem("current_user");
    localStorage.removeItem("hrms_user_role");
    window.location.href = "/login";
  };

  const capitalizeRole = (roleName) =>
    roleName ? roleName.charAt(0).toUpperCase() + roleName.slice(1) : "";

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="logo">HRMS</h2>
          {isMobile && (
            <button
              className="close-sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              <FaTimes />
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          {getMenuItems().map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${
                location.pathname === item.path ? "active" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className={`main-content ${!isSidebarOpen ? "expanded" : ""}`}>
        {/* Navbar */}
        <header className="navbar">
          <div className="navbar-left">
            <button
              className="toggle-sidebar"
              onClick={() => setSidebarOpen(!isSidebarOpen)}
            >
              <FaBars />
            </button>
            <h1 className="page-title">{capitalizeRole(role)} Dashboard</h1>
          </div>

          <div className="navbar-right">
            <div className="notifications">
              <button
                className="notification-btn"
                onClick={() => {
                  setShowNotificationDropdown(!showNotificationDropdown);
                  setShowProfileDropdown(false);
                }}
              >
                <FaBell />
                {notifications.length > 0 && (
                  <span className="notification-badge">
                    {notifications.length}
                  </span>
                )}
              </button>
              {showNotificationDropdown && (
                <div className="notification-dropdown">
                  {notifications.length > 0 ? (
                    notifications.map((notif, index) => (
                      <div key={index} className="notification-item">
                        {notif.message}
                      </div>
                    ))
                  ) : (
                    <div className="no-notifications">No new notifications</div>
                  )}
                </div>
              )}
            </div>

            <div className="user-profile">
              <button
                className="profile-btn"
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowNotificationDropdown(false);
                }}
              >
                <FaUserCircle />
              </button>
              {showProfileDropdown && (
                <div className="profile-dropdown">
                  <Link to={`/${role}_db/profile`}>Profile</Link>
                  <Link to={`/${role}_db/settings`}>Settings</Link>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-content">{children}</div>
      </main>

      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default DashboardLayout;

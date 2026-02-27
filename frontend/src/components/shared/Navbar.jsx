import {
  FaUserCircle,
  FaBell,
  FaChevronDown,
  FaBars,
  FaCog,
  FaUser,
  FaSignOutAlt,
  FaUserCog,
  FaBuilding,
  FaImage,
} from "react-icons/fa";
import ProfilePicture from "./ProfilePicture";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { auth } from "../../services/auth";
import CompanyLogo from "./CompanyLogo";
import "./Navbar.css";

const Navbar = ({ setSidebarCollapsed, role = "employee" }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("current_user") || "null")
  );
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleUserUpdate() {
      const updatedUser = JSON.parse(
        localStorage.getItem("current_user") || "null"
      );
      setUser(updatedUser);
    }
    window.addEventListener("userUpdated", handleUserUpdate);
    return () => window.removeEventListener("userUpdated", handleUserUpdate);
  }, []);

  const handleLogout = () => {
    setShowDropdown(false); // Close dropdown first
    auth.logout(); // Use auth utility to handle logout
    navigate("/login", { replace: true }); // Force navigation to login page
  };

  const getDefaultSettings = () => {
    switch (role) {
      case "admin":
        return {
          title: "HRMS Admin Dashboard",
          name: "Admin User",
          role: "Administrator",
          id: { label: "Admin ID", value: "ADM001" },
          department: "Administration",
          position: "Department Administrator",
          email: "admin@company.com",
          settingsLink: "/employee_db/account-settings",
        };
      case "superadmin":
        return {
          title: "HRMS Super Admin Dashboard",
          name: "Super Admin",
          role: "Super Administrator",
          id: { label: "Super Admin ID", value: "SA001" },
          department: "Executive",
          position: "System Administrator",
          email: "superadmin@company.com",
          settingsLink: "/super_admin_db/system-settings",
        };
      default:
        return {
          title: "HRMS Employee Dashboard",
          name: "Employee",
          role: "Employee",
          id: { label: "Employee ID", value: "EMP001" },
          department: "IT",
          position: "Software Developer",
          email: "employee@company.com",
          settingsLink: "/employee_db/account-settings",
        };
    }
  };

  const settings = getDefaultSettings();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="sidebar-toggle-btn"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          title="Toggle Sidebar"
        >
          <FaBars size={20} />
        </button>
        <div className="company-logo-container">
          <CompanyLogo size="small" />
        </div>
        <h2 className="navbar-title">{settings.title}</h2>
      </div>

      <div className="navbar-right">
        <button className="icon-btn">
          <FaBell className="icon" />
          <span className="notification-dot"></span>
        </button>
        {role === "superadmin" && (
          <button
            className="icon-btn"
            onClick={() => navigate("/super_admin_db/system-settings")}
            title="System Settings"
          >
            <FaCog className="icon" />
          </button>
        )}

        <div className="user-dropdown" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="user-btn"
          >
            <ProfilePicture size="medium" currentUser={user} editable={false} />
            <div className="user-info">
              <div className="user-name">{user?.name || settings.name}</div>
              <div className="user-role">{settings.role}</div>
            </div>
            <FaChevronDown
              className={`chevron ${showDropdown ? "rotate" : ""}`}
            />
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              <div className="dropdown-section">
                <div className="user-details">
                  <ProfilePicture
                    size="large"
                    currentUser={user}
                    editable={true}
                    onUpdate={() => {
                      // Trigger a re-render when profile picture is updated
                      setUser((prev) => ({ ...prev }));
                    }}
                  />
                  <div className="user-details-text">
                    <div className="user-details-name">
                      {user?.name || settings.name}
                    </div>
                    <div className="user-details-role">{settings.role}</div>
                  </div>
                </div>
              </div>

              <div className="dropdown-section">
                <div className="settings-field">
                  <span className="label">{settings.id.label}:</span>
                  <span className="value">
                    {user?.emp_id || settings.id.value}
                  </span>
                </div>
                <div className="settings-field">
                  <span className="label">Department:</span>
                  <span className="value">
                    {user?.department || settings.department}
                  </span>
                </div>
                <div className="settings-field">
                  <span className="label">Position:</span>
                  <span className="value">
                    {user?.position || settings.position}
                  </span>
                </div>
                <div className="settings-field">
                  <span className="label">Email:</span>
                  <span className="value">{user?.email || settings.email}</span>
                </div>
              </div>

              <div className="dropdown-section">
                <div className="dropdown-links">
                  {role === "superadmin" && (
                    <button
                      className="dropdown-link"
                      onClick={() => {
                        navigate("/super_admin_db/system-settings");
                        setShowDropdown(false);
                      }}
                    >
                      <FaCog className="dropdown-link-icon" />
                      <span className="dropdown-link-text">
                        System Settings
                      </span>
                    </button>
                  )}
                  {(role === "admin" || role === "superadmin") && (
                    <button
                      className="dropdown-link"
                      onClick={() => {
                        navigate("/admin_db/company-settings");
                        setShowDropdown(false);
                      }}
                    >
                      <FaBuilding className="dropdown-link-icon" />
                      <span className="dropdown-link-text">
                        Company Settings
                      </span>
                    </button>
                  )}
                  <button
                    className="dropdown-link"
                    onClick={() => {
                      navigate(
                        role === "employee"
                          ? "/employee_db/account-settings"
                          : "/admin_db/account-settings"
                      );
                      setShowDropdown(false);
                    }}
                  >
                    <FaUserCog className="dropdown-link-icon" />
                    <span className="dropdown-link-text">Account Settings</span>
                  </button>
                  <button className="dropdown-link" onClick={handleLogout}>
                    <FaSignOutAlt className="dropdown-link-icon" />
                    <span className="dropdown-link-text">Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

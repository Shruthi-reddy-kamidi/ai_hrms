import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  ClockIcon,
  CalendarIcon,
  MegaphoneIcon,
  BriefcaseIcon,
  HeadphonesIcon,
  SettingsIcon,
  FileTextIcon,
  ClipboardListIcon,
} from "lucide-react";
import "../employee_db/Empsidebar.css";
import { useState } from "react";
import logo from "../../assets/logo.PNG";

export default function Sidebar({ sidebarCollapsed }) {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <HomeIcon />, path: "/employee_db/dashboard" },
    { name: "My Profile", icon: <UserIcon />, path: "/employee/profile" },
    { name: "Attendance", icon: <ClockIcon />, path: "/employee/attendance" },
    { name: "Shifts", icon: <CalendarIcon />, path: "/employee/shifts" },
    {
      name: "Leave Management",
      icon: <ClipboardListIcon />,
      path: "/employee/leave",
    },
    // {
    //   name: "Announcements",
    //   icon: <MegaphoneIcon />,
    //   path: "/employee/announcements",
    // },
    {
      name: "Project",
      icon: <BriefcaseIcon />,
      path: "/employee/project-management",
    },
    {
      name: "Task",
      icon: <FileTextIcon />,
      path: "/employee/task-management",
    },
    // { name: "Help Desk", icon: <HeadphonesIcon />, path: "/employee/helpdesk" },
    // { name: "Settings", icon: <SettingsIcon />, path: "/employee/settings" },
    // {
    //   name: "Reports Management",
    //   icon: <FileTextIcon />,
    //   path: "/employee/reports",
    // },
  ];

  const isExpanded = !sidebarCollapsed || isHovered;

  return (
    <div
      className={`sidebar ${isExpanded ? "expanded" : "collapsed"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="sidebar-header">
        <img src={logo} alt="Company Logo" className="sidebar-logo" />
        <span className={`company-name ${isExpanded ? "fade-in" : "fade-out"}`}>
          AI-HRMS
        </span>
      </div>

      <nav className="menu">
        {menuItems.map((item, index) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={index}
              to={item.path}
              className={`menu-item ${isActive ? "active" : ""}`}
            >
              <span className="icon">{item.icon}</span>
              {isExpanded && <span className="text">{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

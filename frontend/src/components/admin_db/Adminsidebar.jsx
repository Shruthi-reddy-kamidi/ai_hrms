import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  ClockIcon,
  CalendarIcon,
  DollarSignIcon,
  BriefcaseIcon,
  CheckSquareIcon,
  Clock4Icon,
  FileTextIcon,
} from "lucide-react";
import "../admin_db/Adminsidebar.css";
import { useState } from "react";
import logo from "../../assets/logo.PNG";

export default function Sidebar({ sidebarCollapsed }) {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <HomeIcon />, path: "/dashboard" },
    // { name: "My Profile", icon: <UserIcon />, path: "/admin/profile" },
    {
      name: "Employee Management",
      icon: <UserIcon />,
      path: "/Admin-employee-list",
    },
    { name: "Clock-IN/Clock-Out", icon: <ClockIcon />, path: "/Admin-Clock" },
    {
      name: "Attendance Management",
      icon: <CalendarIcon />,
      path: "/Admin-Attendance",
    },
    {
      name: "Leave Management",
      icon: <CheckSquareIcon />,
      path: "/leave-management",
    },
    {
      name: "Payroll Management",
      icon: <DollarSignIcon />,
      path: "/payroll-management",
    },
    {
      name: "Project Management",
      icon: <BriefcaseIcon />,
      path: "/project-management",
    },
    {
      name: "Task Management",
      icon: <CheckSquareIcon />,
      path: "/task-management",
    },
    // { name: "Shift Management", icon: <Clock4Icon />, path: "/shifts" },
    // { name: "Reports Management", icon: <FileTextIcon />, path: "/reports" },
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
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`menu-item ${
              location.pathname === item.path ? "active" : ""
            }`}
          >
            <span className="icon">{item.icon}</span>
            {isExpanded && <span className="text">{item.name}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}

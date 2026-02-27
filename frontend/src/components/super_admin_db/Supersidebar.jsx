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
import "./Supersidebar.css";
import { useState } from "react";
import logo from "../../assets/logo.PNG";

export default function Sidebar({ sidebarCollapsed }) {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      icon: <HomeIcon />,
      path: "/super_admin_db/dashboard",
    },
    // { name: "My Profile", icon: <UserIcon />, path: "/super-admin/profile" },
    {
      name: "Employee Management",
      icon: <UserIcon />,
      path: "/superadmin-employee-list",
    },
    {
      name: "Clock-IN/Clock-Out",
      icon: <ClockIcon />,
      path: "/superadmin-clock",
    },
    {
      name: "Attendance Management",
      icon: <CalendarIcon />,
      path: "/superadmin-attendance",
    },
    {
      name: "Leave Management",
      icon: <CheckSquareIcon />,
      path: "/superadmin-leave-management",
    },
    {
      name: "Landing Page",
      icon: <FileTextIcon />,
      path: "/super_admin_db/landing-page",
    },
    {
      name: "Payroll Management",
      icon: <DollarSignIcon />,
      path: "/superadmin-payroll", // ✅ corrected
    },

    {
      name: "Project Management",
      icon: <BriefcaseIcon />,
      path: "/superadmin-project-management",
    },
    {
      name: "Task Management",
      icon: <CheckSquareIcon />,
      path: "/superadmin-task-management",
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
              location.pathname.startsWith(item.path) ? "active" : ""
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

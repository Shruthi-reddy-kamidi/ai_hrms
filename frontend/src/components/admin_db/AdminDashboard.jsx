import { useEffect, useState } from "react";
import DashboardCard from "../admin_db/DashboardCard";
import EmployeeList from "../admin_db/EmployeeList";
import CreateEmployee from "../admin_db/CreateEmployee";
import EmployeeViewModal from "../admin_db/EmployeeViewModal";
import {
  FaUserPlus,
  FaDownload,
  FaBell,
  FaChartLine,
  FaClock,
  FaUserTie,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import "./AdminDashboard.css";

export default function SuperAdminDashboard() {
  const [user, setUser] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("current_user"));
    setUser(userData);
  }, []);

  const attendanceData = [
    { name: "Mon", present: 35 },
    { name: "Tue", present: 42 },
    { name: "Wed", present: 30 },
    { name: "Thu", present: 50 },
    { name: "Fri", present: 48 },
  ];

  const adminPerformance = [
    { name: "Week 1", tasks: 20 },
    { name: "Week 2", tasks: 32 },
    { name: "Week 3", tasks: 28 },
    { name: "Week 4", tasks: 36 },
  ];

  const recentActivities = [
    {
      icon: <FaUserTie />,
      title: "New Employee Added",
      desc: "John Doe joined TechCorp",
      time: "10 mins ago",
    },
    {
      icon: <FaChartLine />,
      title: "Payroll Updated",
      desc: "September payroll finalized",
      time: "1 hour ago",
    },
    {
      icon: <FaClock />,
      title: "Attendance Report Generated",
      desc: "Weekly attendance exported",
      time: "Yesterday",
    },
    {
      icon: <FaBell />,
      title: "System Alert",
      desc: "Backup completed successfully",
      time: "2 days ago",
    },
  ];

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Super Admin Dashboard</h1>
          <p>Welcome back, {user?.name || "Admin"}</p>
        </div>
        <div className="dashboard-date">{new Date().toLocaleDateString()}</div>
      </header>

      {/* Summary Cards */}
      <div className="dashboard-grid">
        <DashboardCard
          title="Total Companies"
          value="12"
          trend="+2 this month"
          trendUp
        />
        <DashboardCard
          title="Total Employees"
          value="260"
          trend="+8 active today"
          trendUp
        />
        <DashboardCard
          title="Admins Online"
          value="7"
          trend="Currently active"
          trendUp
        />
        <DashboardCard
          title="System Health"
          value="Operational"
          trend="All systems running"
          trendUp
        />
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary"
        >
          <FaUserPlus /> Add Employee
        </button>
        <button className="btn-secondary">
          <FaDownload /> Download Report
        </button>
        <button className="btn-secondary">
          <FaBell /> Notifications
        </button>
      </div>

      <div className="dashboard-sections">
        {/* Employee Management */}
        <section className="dashboard-section">
          <h2 className="section-title">Employee Management</h2>
          <EmployeeList
            isAdmin={true}
            onView={(employee) => {
              setSelectedEmployee(employee);
              setShowViewModal(true);
            }}
          />
        </section>

        {/* Attendance Overview */}
        <section className="dashboard-section">
          <h2 className="section-title">Attendance Overview (This Week)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={attendanceData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="present" fill="#4F46E5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* Admin Performance */}
        <section className="dashboard-section">
          <h2 className="section-title">Admin Performance Overview</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={adminPerformance}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="tasks"
                stroke="#10B981"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>

        {/* Recent Activity */}
        <section className="dashboard-section">
          <h2 className="section-title">Recent Activities</h2>
          <ul className="activity-list">
            {recentActivities.map((activity, idx) => (
              <li key={idx} className="activity-item">
                <div className="activity-icon">{activity.icon}</div>
                <div className="activity-info">
                  <h3>{activity.title}</h3>
                  <p>{activity.desc}</p>
                  <span>{activity.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreateEmployee
          onClose={() => {
            setShowCreateModal(false);
            setSelectedEmployee(null);
          }}
          employee={selectedEmployee}
        />
      )}

      {showViewModal && selectedEmployee && (
        <EmployeeViewModal
          employee={selectedEmployee}
          onClose={() => {
            setShowViewModal(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
}

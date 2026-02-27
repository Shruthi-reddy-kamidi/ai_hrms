import React, { useState, useEffect } from "react";
import "./AdminProfile.css";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Shield,
  Edit2,
  Save,
  X,
  Camera,
  Users,
  BarChart3,
  FileText,
  Activity,
  Settings,
} from "lucide-react";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const AdminProfile = () => {
  const defaultProfile = {
    name: "Admin User",
    email: "admin@company.com",
    phone: "123-456-7890",
    address: "123 Admin St, City",
    department: "Administration",
    position: "Department Admin",
    admin_id: "ADM001",
    joining_date: "2023-01-01",
    managed_departments: ["IT", "HR", "Finance"],
    access_level: "Department Admin",
    total_employees_managed: 25,
    profilePic: null,
    recentActivities: [
      "Approved leave request from John Doe",
      "Added new employee: Jane Smith",
      "Updated department budget report",
    ],
    stats: {
      totalEmployees: 25,
      totalDepartments: 3,
      activeProjects: 5,
    },
  };

  const [profile, setProfile] = useState(defaultProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(defaultProfile);

  useEffect(() => {
    const raw = localStorage.getItem("admin_profile");
    if (raw) {
      try {
        const storedProfile = JSON.parse(raw) || {};
        // merge with defaults to avoid missing fields causing runtime errors
        const merged = {
          ...defaultProfile,
          ...storedProfile,
          stats: {
            ...(defaultProfile.stats || {}),
            ...(storedProfile.stats || {}),
          },
          recentActivities:
            storedProfile.recentActivities || defaultProfile.recentActivities,
        };
        setProfile(merged);
        setFormData(merged);
      } catch (e) {
        // corrupted data, reset to defaults
        localStorage.setItem("admin_profile", JSON.stringify(defaultProfile));
        setProfile(defaultProfile);
        setFormData(defaultProfile);
      }
    } else {
      localStorage.setItem("admin_profile", JSON.stringify(defaultProfile));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setProfile(formData);
    localStorage.setItem("admin_profile", JSON.stringify(formData));
    setIsEditing(false);
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedData = { ...formData, profilePic: reader.result };
        setFormData(updatedData);
        setProfile(updatedData);
        localStorage.setItem("admin_profile", JSON.stringify(updatedData));
      };
      reader.readAsDataURL(file);
    }
  };

  const performanceData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Employee Satisfaction (%)",
        data: [75, 80, 82, 85, 87, 90],
        fill: false,
        borderColor: "#4dabf7",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="admin-profile-container">
      {/* Header */}
      <div className="profile-header">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
        {!isEditing ? (
          <button className="edit-button" onClick={() => setIsEditing(true)}>
            <Edit2 size={18} /> Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button className="save-button" onClick={handleSave}>
              <Save size={18} /> Save
            </button>
            <button
              className="cancel-button"
              onClick={() => {
                setIsEditing(false);
                setFormData(profile);
              }}
            >
              <X size={18} /> Cancel
            </button>
          </div>
        )}
      </div>

      {/* Profile Picture */}
      <div className="profile-pic-section">
        <div className="profile-pic-wrapper">
          <img
            src={profile.profilePic || "/default-avatar.png"}
            alt="Profile"
            className="profile-pic"
          />
          {isEditing && (
            <label className="camera-overlay">
              <Camera size={18} />
              <input
                type="file"
                accept="image/*"
                onChange={handleProfilePicChange}
                hidden
              />
            </label>
          )}
        </div>
        <h3>{profile.name}</h3>
        <p>{profile.position}</p>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <Users size={24} />
          <label>Total Employees</label>
          <p>{profile.stats.totalEmployees}</p>
        </div>
        <div className="stat-card">
          <Briefcase size={24} />
          <label>Departments</label>
          <p>{profile.stats.totalDepartments}</p>
        </div>
        <div className="stat-card">
          <FileText size={24} />
          <label>Active Projects</label>
          <p>{profile.stats.activeProjects}</p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="profile-section">
        <h3 className="section-title">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["name", "email", "phone", "address"].map((field) => (
            <div key={field} className="field-group">
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              {isEditing ? (
                <input
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile[field]}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chart Section */}
      <div className="profile-section">
        <h3 className="section-title">Performance Overview</h3>
        <Line data={performanceData} />
      </div>

      {/* Recent Activity */}
      <div className="profile-section">
        <h3 className="section-title">Recent Activities</h3>
        <ul className="activity-list">
          {profile.recentActivities.map((act, i) => (
            <li key={i}>
              <Activity size={16} /> {act}
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="profile-section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions">
          <button>
            <Users size={18} /> Manage Employees
          </button>
          <button>
            <Briefcase size={18} /> Manage Departments
          </button>
          <button>
            <Settings size={18} /> System Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;

import React, { useState, useEffect } from "react";
import "./SuperAdminProfile.css";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Shield,
  Key,
  Edit2,
  Save,
  X,
  Camera,
  Users,
  Building,
} from "lucide-react";

const SuperAdminProfile = () => {
  const defaultProfile = {
    name: "Super Admin",
    email: "superadmin@company.com",
    phone: "123-456-7890",
    address: "123 Super Admin St, City",
    super_admin_id: "SA001",
    joining_date: "2023-01-01",
    role: "Super Administrator",
    access_level: "Full System Access",
    system_privileges: [
      "User Management",
      "System Configuration",
      "Security Settings",
      "Audit Logs",
      "Company Settings",
    ],
    total_admins_managed: 5,
    total_departments: 8,
    total_employees: 150,
    last_security_update: "2023-09-01",
  };

  const [profile, setProfile] = useState(defaultProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(defaultProfile);

  useEffect(() => {
    const storedProfile = JSON.parse(
      localStorage.getItem("super_admin_profile")
    );
    if (storedProfile) {
      setProfile(storedProfile);
      setFormData(storedProfile);
    } else {
      setProfile(defaultProfile);
      setFormData(defaultProfile);
      localStorage.setItem(
        "super_admin_profile",
        JSON.stringify(defaultProfile)
      );
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setProfile(formData);
    localStorage.setItem("super_admin_profile", JSON.stringify(formData));
    setIsEditing(false);
  };

  return (
    <div className="super-admin-profile-container">
      <div className="profile-header">
        <h2 className="text-2xl font-bold mb-4">Super Admin Profile</h2>
        {!isEditing ? (
          <button className="edit-button" onClick={() => setIsEditing(true)}>
            <Edit2 size={20} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button className="save-button" onClick={handleSave}>
              <Save size={20} />
              Save
            </button>
            <button
              className="cancel-button"
              onClick={() => {
                setIsEditing(false);
                setFormData(profile);
              }}
            >
              <X size={20} />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h3 className="section-title">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="field-group">
              <label>
                <User size={16} />
                Full Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.name}</p>
              )}
            </div>
            <div className="field-group">
              <label>
                <Mail size={16} />
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.email}</p>
              )}
            </div>
            <div className="field-group">
              <label>
                <Phone size={16} />
                Phone
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.phone}</p>
              )}
            </div>
            <div className="field-group">
              <label>
                <MapPin size={16} />
                Address
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile.address}</p>
              )}
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3 className="section-title">System Access</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="field-group">
              <label>
                <Key size={16} />
                Super Admin ID
              </label>
              <p>{profile.super_admin_id}</p>
            </div>
            <div className="field-group">
              <label>
                <Shield size={16} />
                Role
              </label>
              <p>{profile.role}</p>
            </div>
            <div className="field-group">
              <label>
                <Shield size={16} />
                Access Level
              </label>
              <p>{profile.access_level}</p>
            </div>
            <div className="field-group">
              <label>
                <Shield size={16} />
                Last Security Update
              </label>
              <p>{profile.last_security_update}</p>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3 className="section-title">System Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat-card">
              <Users size={24} />
              <label>Total Admins</label>
              <p>{profile.total_admins_managed}</p>
            </div>
            <div className="stat-card">
              <Building size={24} />
              <label>Departments</label>
              <p>{profile.total_departments}</p>
            </div>
            <div className="stat-card">
              <Users size={24} />
              <label>Total Employees</label>
              <p>{profile.total_employees}</p>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3 className="section-title">System Privileges</h3>
          <div className="privileges-list">
            {profile.system_privileges.map((privilege, index) => (
              <span key={index} className="privilege-tag">
                {privilege}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminProfile;

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./DashboardProfile.css";

const DashboardProfile = () => {
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1234567890",
    department: "Engineering",
    designation: "Software Developer",
    joiningDate: "2025-01-15",
    address: "123 Main Street, City, Country",
    emergencyContact: "Jane Doe - +1987654321 (Spouse)",
    bloodGroup: "O+",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("hrms_user_role");

  useEffect(() => {
    console.log("Current userId:", userId);
    console.log("Current userRole:", userRole);
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      console.log("Fetching profile for userId:", userId);
      const response = await axios.get(
        `http://localhost:3001/api/profile/${userId}`
      );
      console.log("Profile data received:", response.data);
      setProfile(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching profile:", err);
      setError("Failed to load profile data");
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3001/api/profile/${userId}`, profile);
      setIsEditing(false);
      setError(null);
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  if (loading) return <div className="profile-loading">Loading profile...</div>;
  if (error) return <div className="profile-error">{error}</div>;

  return (
    <div className="dashboard-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          <img
            src={profile.avatar || "https://via.placeholder.com/150"}
            alt="Profile"
            className="avatar-image"
          />
          {isEditing && (
            <button className="change-avatar-btn">Change Photo</button>
          )}
        </div>
        <div className="profile-title">
          <h1>
            {profile.firstName} {profile.lastName}
          </h1>
          <span className="designation">{profile.designation}</span>
          <span className="department">{profile.department}</span>
        </div>
        <button
          className={`edit-profile-btn ${isEditing ? "save" : "edit"}`}
          onClick={() => (isEditing ? handleSubmit() : setIsEditing(true))}
        >
          {isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>

      <div className="profile-content">
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled
                required
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                value={profile.department}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Designation</label>
              <input
                type="text"
                name="designation"
                value={profile.designation}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Joining Date</label>
              <input
                type="date"
                name="joiningDate"
                value={profile.joiningDate}
                onChange={handleChange}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Blood Group</label>
              <input
                type="text"
                name="bloodGroup"
                value={profile.bloodGroup}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              name="address"
              value={profile.address}
              onChange={handleChange}
              disabled={!isEditing}
              rows={3}
            />
          </div>

          <div className="form-group full-width">
            <label>Emergency Contact Details</label>
            <textarea
              name="emergencyContact"
              value={profile.emergencyContact}
              onChange={handleChange}
              disabled={!isEditing}
              rows={2}
            />
          </div>

          {isEditing && (
            <div className="form-actions">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button type="submit" className="save-btn">
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default DashboardProfile;

import React, { useState, useEffect } from "react";
import { Camera, Save, X } from "lucide-react";
import "./AccountSettings.css";

const AccountSettings = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    empName: "",
    empEmail: "",
    empId: "",
    empRole: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    profileImage: null,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("current_user"));
    if (userData) {
      setUser(userData);
      setFormData({
        ...formData,
        empName: userData.empName || "",
        empEmail: userData.empEmail || "",
        empId: userData.empId || "",
        empRole: userData.empRole || "",
        profileImage: userData.profileImage || null,
      });
    }
    // eslint-disable-next-line
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          profileImage: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setError("");
    setSuccess("");

    // Password validation if user tries to update password
    if (
      formData.currentPassword ||
      formData.newPassword ||
      formData.confirmPassword
    ) {
      if (!formData.currentPassword) {
        setError("Please enter your current password.");
        return;
      }
      if (formData.newPassword.length < 6) {
        setError("New password must be at least 6 characters long.");
        return;
      }
      if (formData.newPassword !== formData.confirmPassword) {
        setError("New password and confirm password do not match.");
        return;
      }
    }

    // Update user object
    const updatedUser = { ...user, ...formData };

    // Don’t save raw passwords to localStorage (demo only)
    delete updatedUser.currentPassword;
    delete updatedUser.newPassword;
    delete updatedUser.confirmPassword;

    localStorage.setItem("current_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);

    // Clear password fields after save
    setFormData((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));

    // Dispatch event to update navbar
    window.dispatchEvent(new Event("userUpdated"));

    // Show success message
    setSuccess("Profile updated successfully!");
    setTimeout(() => setSuccess(""), 3000); // Auto-hide after 3 sec
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="account-settings-container">
      <div className="header">
        <h2>Account Settings</h2>
        {!isEditing ? (
          <button className="edit-button" onClick={() => setIsEditing(true)}>
            Edit Settings
          </button>
        ) : (
          <div className="button-group">
            <button className="save-button" onClick={handleSave}>
              <Save size={16} />
              Save Changes
            </button>
            <button
              className="cancel-button"
              onClick={() => {
                setIsEditing(false);
                setFormData(user);
                setError("");
                setSuccess("");
              }}
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Messages */}
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="profile-section">
        <div className="profile-image-section">
          <div className="profile-image-container">
            {formData.profileImage ? (
              <img
                src={formData.profileImage}
                alt="Profile"
                className="profile-image"
              />
            ) : (
              <div className="profile-placeholder">
                {formData.empName ? formData.empName[0].toUpperCase() : "U"}
              </div>
            )}
            {isEditing && (
              <label className="image-upload-label">
                <Camera size={20} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                />
              </label>
            )}
          </div>
        </div>

        <div className="settings-form">
          <div className="form-section">
            <h3>Employee Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Employee Name</label>
                <input
                  type="text"
                  name="empName"
                  value={formData.empName}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              <div className="form-group">
                <label>Employee Email</label>
                <input
                  type="email"
                  name="empEmail"
                  value={formData.empEmail}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              <div className="form-group">
                <label>Employee ID</label>
                <input
                  type="text"
                  name="empId"
                  value={formData.empId}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              <div className="form-group">
                <label>Employee Role</label>
                <input
                  type="text"
                  name="empRole"
                  value={formData.empRole}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Password Settings</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;

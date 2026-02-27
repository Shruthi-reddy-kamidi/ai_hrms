import React, { useState, useEffect } from "react";
import { Camera, Save, X } from "lucide-react";
import employeeCRUD from "../../services/employeeCRUD";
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
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
      
      // Map user to numeric ID for API calls
      let userId;
      if (currentUser.id === 'ES001' || currentUser.email === 'employee@demo.com') {
        userId = 1;
      } else if (currentUser.id === 'AD001' || currentUser.email === 'admin@demo.com') {
        userId = 2;
      } else if (currentUser.id === 'SA001' || currentUser.email === 'superadmin@demo.com') {
        userId = 3;
      } else {
        userId = 1; // Default fallback
      }
      
      console.log('Current user from localStorage:', currentUser);
      console.log('Using userId for profile fetch:', userId);
      
      console.log('Fetching profile for userId:', userId);
      
      const userData = await employeeCRUD.getUserProfile(userId);
      console.log('Received user data:', userData);
      
      if (userData) {
        console.log('Setting user data:', userData);
        // Store original photo format for comparison
        const userDataWithPhoto = {
          ...userData,
          photo: userData.photo ? (userData.photo.startsWith('data:') ? userData.photo : `data:image/jpeg;base64,${userData.photo}`) : null
        };
        setUser(userDataWithPhoto);
        // Convert base64 photo to data URL format for display
        let profileImageUrl = null;
        if (userData.photo) {
          profileImageUrl = userData.photo.startsWith('data:') 
            ? userData.photo 
            : `data:image/jpeg;base64,${userData.photo}`;
        }
        
        setFormData({
          ...formData,
          empName: userData.name || "",
          empEmail: userData.email || "",
          empId: userData.id || userData.emp_id || userId,
          empRole: userData.emp_role || userData.role || "Employee",
          profileImage: profileImageUrl,
        });
        console.log('User data loaded successfully');
      } else {
        console.warn('No user data returned');
        setError('Failed to load user profile');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Error loading profile: ' + error.message);
    }
  };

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

  const handleSave = async () => {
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

    try {
      const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
      
      // Map user to numeric ID for API calls
      let userId;
      if (currentUser.id === 'ES001' || currentUser.email === 'employee@demo.com') {
        userId = 1;
      } else if (currentUser.id === 'AD001' || currentUser.email === 'admin@demo.com') {
        userId = 2;
      } else if (currentUser.id === 'SA001' || currentUser.email === 'superadmin@demo.com') {
        userId = 3;
      } else {
        userId = 1; // Default fallback
      }
      
      console.log('Using userId for profile update:', userId);
      
      const updateData = {
        name: formData.empName,
        email: formData.empEmail,
        role: formData.empRole
      };
      
      // Only include photo if it's a new upload (not the existing database photo)
      if (formData.profileImage && formData.profileImage !== user.photo && formData.profileImage.startsWith('data:')) {
        updateData.photo = formData.profileImage;
      }
      
      if (formData.newPassword) {
        updateData.password = formData.newPassword;
      }

      const response = await employeeCRUD.updateUserProfile(userId, updateData);
      console.log('Profile update response:', response);
      
      // Refresh user data after successful update
      await fetchUserData();
      setIsEditing(false);

      setFormData((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));

      // Update localStorage with new user data
      const storedUser = JSON.parse(localStorage.getItem('current_user') || '{}');
      const updatedCurrentUser = {
        ...storedUser,
        name: formData.empName,
        email: formData.empEmail,
        role: formData.empRole
      };
      localStorage.setItem("current_user", JSON.stringify(updatedCurrentUser));

      window.dispatchEvent(new Event("userUpdated"));
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setError("Failed to update profile. Please try again.");
    }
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
                // Reset form data to original user data
                setFormData({
                  empName: user.name || "",
                  empEmail: user.email || "",
                  empId: user.id || user.emp_id || "",
                  empRole: user.emp_role || user.role || "Employee",
                  profileImage: user.photo || null,
                  currentPassword: "",
                  newPassword: "",
                  confirmPassword: "",
                });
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
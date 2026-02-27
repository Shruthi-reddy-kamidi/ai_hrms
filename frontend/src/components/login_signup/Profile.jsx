import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaLock, FaCamera, FaIdBadge, FaAddressCard } from "react-icons/fa";
import { userAPI } from '../../services/api';
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(() => {
    const storedUser = JSON.parse(localStorage.getItem("current_user") || "null");
    if (storedUser && !storedUser.id) {
      storedUser.id = storedUser.email === 'superadmin@demo.com' ? 1 : 
                     storedUser.email === 'admin@demo.com' ? 2 : 
                     storedUser.email === 'employee@demo.com' ? 3 : Date.now();
    }
    return storedUser || { id: 1, name: 'John Doe', email: 'john.doe@company.com', role: 'Employee' };
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    emp_role: user?.emp_role || user?.role || "employee",
    emp_id: user?.emp_id || user?.employeeId || "",
    current_password: "",
    new_password: "",
    confirm_password: "",
    photo: user?.photo || null,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
      const userId = currentUser.employeeId || currentUser.id || user?.id;
      
      if (userId) {
        const userData = await userAPI.getProfile(userId);
        setUser({...userData, id: userId});
        setFormData({
          name: userData.name || currentUser.name || "",
          email: userData.email || currentUser.email || "",
          role: userData.emp_role || currentUser.role || "",
          employeeId: userData.employee_id || currentUser.employeeId || "",
          currentPassword: "Eversoft@123",
          newPassword: "",
          confirmPassword: "",
          profileImage: userData.profile_photo || "",
        });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      // Use localStorage data as fallback
      const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
      setUser(currentUser);
      setFormData({
        name: currentUser.name || "",
        email: currentUser.email || "",
        role: currentUser.role || currentUser.emp_role || "",
        employeeId: currentUser.emp_id || currentUser.employeeId || "",
        currentPassword: "Eversoft@123",
        newPassword: "",
        confirmPassword: "",
        profileImage: "",
      });
    }
  };



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        return;
      }
      
      // Store the file object directly
      setFormData(prev => ({
        ...prev,
        photo: file
      }));

      // Also create a preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          photoPreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.new_password !== formData.confirm_password) {
      alert("New password and confirm password don't match!");
      return;
    }

    try {
      setLoading(true);
      const formDataToSend = new FormData();
      
      // Append text fields
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('emp_role', formData.emp_role);
      formDataToSend.append('emp_id', formData.emp_id);
      
      if (formData.new_password) {
        formDataToSend.append('current_password', formData.current_password);
        formDataToSend.append('new_password', formData.new_password);
      }

      // Handle photo upload
      if (formData.photo instanceof File) {
        formDataToSend.append('photo', formData.photo);
      }

      // Get the current user from localStorage
      const currentUser = JSON.parse(localStorage.getItem('current_user'));
      console.log('User object:', currentUser);
      console.log('Current user from localStorage:', currentUser);
      console.log('User ID:', currentUser.id);

      const response = await userAPI.updateProfile(currentUser.id, formDataToSend);

      // Update local storage with new user data
      const updatedUser = {
        ...currentUser,
        ...response.user,
        // Convert photo to base64 if it exists
        photo: response.user.photo ? `data:image/jpeg;base64,${response.user.photo}` : null
      };
      localStorage.setItem('current_user', JSON.stringify(updatedUser));
      
      setUser(updatedUser);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
    e.preventDefault();
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    
    if (formData.newPassword && !formData.currentPassword) {
      alert("Please enter current password to change password");
      return;
    }
    
    try {
      const updateData = {
        name: formData.name,
        email: formData.email,
        employee_id: formData.employeeId,
        emp_role: formData.role
      };
      
      if (formData.newPassword) {
        updateData.new_password = formData.newPassword;
      }
      
      console.log('Sending update data:', updateData);
      
      const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
      const userId = user?.employeeId || user?.id || currentUser.employeeId || currentUser.id;
      
      console.log('User object:', user);
      console.log('Current user from localStorage:', currentUser);
      console.log('User ID:', userId);
      
      if (!userId) {
        alert('User ID not found. Please login again.');
        return;
      }
      
      const result = await userAPI.updateProfile(userId, updateData);
      
      const updatedUser = {
        ...user,
        ...result.user,
        profileImage: result.user.profile_photo,
      };
      localStorage.setItem("current_user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsEditing(false);
      setFormData((prev) => ({
        ...prev,
        currentPassword: "Eversoft@123",
        newPassword: "",
        confirmPassword: "",
      }));
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.error || 'Error updating profile');
    }
  };

  return (
    <div className="profile-container">
      <h1 className="profile-title">Profile Settings</h1>

      <div className="profile-card">
        <form onSubmit={handleSubmit} className="profile-form">
          {/* Profile Image */}
          <div className="profile-image-section">
            <div className="profile-avatar" style={{backgroundColor: '#cccccc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: '14px'}}>
              {formData.profileImage ? (
                <img src={formData.profileImage} alt="Profile" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              ) : (
                'No Photo'
              )}
            </div>
            {isEditing && (
              <label className="upload-btn">
                <FaCamera />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="profile-label">Name</label>
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                className="profile-input"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="profile-label">Email</label>
            <div className="input-wrapper">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
                className="profile-input"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="profile-label">Role</label>
            <div className="input-wrapper">
              <FaIdBadge className="input-icon" />
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                disabled={!isEditing}
                className="profile-input"
              />
            </div>
          </div>

          {/* Employee ID */}
          <div>
            <label className="profile-label">Employee ID</label>
            <div className="input-wrapper">
              <FaAddressCard className="input-icon" />
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                disabled={!isEditing}
                className="profile-input"
              />
            </div>
          </div>

          {/* Passwords */}
          {isEditing && (
            <>
              <div>
                <label className="profile-label">Current Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    className="profile-input"
                  />
                </div>
              </div>

              <div>
                <label className="profile-label">New Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="profile-input"
                  />
                </div>
              </div>

              <div>
                <label className="profile-label">Confirm New Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="profile-input"
                  />
                </div>
              </div>
            </>
          )}

          {/* Buttons */}
          <div className="button-group">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="btn-cancel"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="btn-primary"
              >
                Edit Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

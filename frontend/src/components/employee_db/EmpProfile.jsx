import React, { useState, useEffect } from "react";
import employeeCRUD from "../../services/employeeCRUD";
import "./EmpProfile.css";

export default function EmpProfile() {
  const [profileImage, setProfileImage] = useState(null);
  const [selectedState, setSelectedState] = useState("");
  const [cities, setCities] = useState([]);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    country: 'India',
    state: '',
    city: '',
    postalCode: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const stateCityData = {
    "Andhra Pradesh": ["Vijayawada", "Visakhapatnam", "Guntur", "Nellore"],
    Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangalore", "Hubli"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
  };



  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId') || '12';
      const data = await employeeCRUD.getUserProfile(userId);
      if (data) {
        const nameParts = (data.name || '').split(' ');
        setUserData({
          firstName: nameParts[0] || '',
          lastName: nameParts.slice(1).join(' ') || '',
          email: data.email || '',
          phone: data.phone || '',
          address: data.address || '',
          country: 'India',
          state: data.state || '',
          city: data.city || '',
          postalCode: data.postalCode || ''
        });
        if (data.state) {
          setSelectedState(data.state);
          setCities(stateCityData[data.state] || []);
        }
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const userId = localStorage.getItem('userId') || '12';
      const updateData = {
        name: `${userData.firstName} ${userData.lastName}`.trim(),
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
        state: userData.state,
        city: userData.city,
        postalCode: userData.postalCode
      };
      await employeeCRUD.updateUserProfile(userId, updateData);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setCities(stateCityData[state] || []);
    handleInputChange('state', state);
    handleInputChange('city', ''); // Reset city when state changes
  };

  return (
    <div className="emp-profile-container">
      <div className="emp-profile-header">
        <h2>Employee Profile</h2>
        <p>Manage your personal and account information</p>
      </div>

      <div className="emp-profile-card">
        <div className="emp-profile-top">
          <div className="emp-profile-photo">
            <div className="profile-pic-wrapper">
              <img
                src={
                  profileImage ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="Profile"
                className="profile-pic"
              />
              <label htmlFor="upload-photo" className="upload-btn">
                Upload
              </label>
              <input
                id="upload-photo"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>
          </div>

          <div className="emp-basic-info">
            <h3>Basic Information</h3>
            <div className="form-grid-horizontal">
              <div className="form-group">
                <label>First Name</label>
                <input 
                  type="text" 
                  placeholder="Enter first name" 
                  value={userData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input 
                  type="text" 
                  placeholder="Enter last name" 
                  value={userData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  value={userData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input 
                  type="text" 
                  placeholder="Enter phone number" 
                  value={userData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Address Information</h3>
          <div className="form-grid-horizontal">
            <div className="form-group">
              <label>Address</label>
              <input 
                type="text" 
                placeholder="Street address" 
                value={userData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label>Country</label>
              <select value={userData.country} disabled>
                <option value="India">India</option>
              </select>
            </div>
            <div className="form-group">
              <label>State</label>
              <select value={userData.state} onChange={handleStateChange} disabled={loading}>
                <option value="">Select State</option>
                {Object.keys(stateCityData).map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>City</label>
              <select 
                value={userData.city} 
                onChange={(e) => handleInputChange('city', e.target.value)}
                disabled={!cities.length || loading}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Postal Code</label>
              <input 
                type="text" 
                placeholder="Postal code" 
                value={userData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Change Password</h3>
          <div className="form-grid-horizontal">
            <div className="form-group">
              <label>Current Password</label>
              <input type="password" placeholder="Enter current password" />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input type="password" placeholder="Enter new password" />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm new password" />
            </div>
          </div>
        </div>

        <div className="profile-buttons">
          <button type="button" className="btn-cancel" disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn-save" onClick={handleSave} disabled={loading || saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

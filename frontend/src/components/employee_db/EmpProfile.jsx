import React, { useState } from "react";
import "./EmpProfile.css";

export default function EmpProfile() {
  const [profileImage, setProfileImage] = useState(null);
  const [selectedState, setSelectedState] = useState("");
  const [cities, setCities] = useState([]);

  const stateCityData = {
    "Andhra Pradesh": ["Vijayawada", "Visakhapatnam", "Guntur", "Nellore"],
    Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangalore", "Hubli"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
  };

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setCities(stateCityData[state] || []);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result);
      reader.readAsDataURL(file);
    }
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
                <input type="text" placeholder="Enter first name" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" placeholder="Enter last name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter email address" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="text" placeholder="Enter phone number" />
              </div>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Address Information</h3>
          <div className="form-grid-horizontal">
            <div className="form-group">
              <label>Address</label>
              <input type="text" placeholder="Street address" />
            </div>
            <div className="form-group">
              <label>Country</label>
              <select>
                <option value="India">India</option>
              </select>
            </div>
            <div className="form-group">
              <label>State</label>
              <select onChange={handleStateChange}>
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
              <select disabled={!cities.length}>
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
              <input type="text" placeholder="Postal code" />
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
          <button type="button" className="btn-cancel">
            Cancel
          </button>
          <button type="submit" className="btn-save">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

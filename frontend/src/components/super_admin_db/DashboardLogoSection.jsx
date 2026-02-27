import React from "react";
import { useNavigate } from "react-router-dom";
import "./DashboardLogoSection.css";

const DashboardLogoSection = () => {
  const navigate = useNavigate();
  const companyLogo = localStorage.getItem("companyLogo");
  const landingImage = localStorage.getItem("landingImage");

  return (
    <div className="dashboard-logo-section">
      <div className="logo-preview-container">
        <div className="logo-preview">
          <h3>Company Logo</h3>
          {companyLogo ? (
            <img
              src={companyLogo}
              alt="Company Logo"
              className="preview-image"
            />
          ) : (
            <div className="no-image">No logo uploaded</div>
          )}
        </div>
        <div className="logo-preview">
          <h3>Landing Page Image</h3>
          {landingImage ? (
            <img
              src={landingImage}
              alt="Landing Page"
              className="preview-image landing"
            />
          ) : (
            <div className="no-image">No image uploaded</div>
          )}
        </div>
      </div>
      <button
        className="manage-logos-btn"
        onClick={() => navigate("/super_admin_db/logo-management")}
      >
        Manage Company Images
      </button>
    </div>
  );
};

export default DashboardLogoSection;

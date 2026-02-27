import React, { useState, useRef } from "react";
import { FaUpload, FaImage, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import "./LogoManagement.css";

const LogoManagement = () => {
  const [companyLogo, setCompanyLogo] = useState(
    localStorage.getItem("companyLogo") || ""
  );
  const [landingImage, setLandingImage] = useState(
    localStorage.getItem("landingImage") || ""
  );
  const [previewLogo, setPreviewLogo] = useState(companyLogo);
  const [previewLanding, setPreviewLanding] = useState(landingImage);
  const [showConfirm, setShowConfirm] = useState(false);

  const logoInputRef = useRef(null);
  const landingInputRef = useRef(null);

  const handleFileSelect = (type, e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        const imageUrl = reader.result;
        if (type === "logo") {
          setPreviewLogo(imageUrl);
        } else {
          setPreviewLanding(imageUrl);
        }
        setShowConfirm(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (previewLogo !== companyLogo) {
      localStorage.setItem("companyLogo", previewLogo);
      setCompanyLogo(previewLogo);
    }
    if (previewLanding !== landingImage) {
      localStorage.setItem("landingImage", previewLanding);
      setLandingImage(previewLanding);
    }
    setShowConfirm(false);
    // Dispatch event to notify other components
    window.dispatchEvent(new Event("logoUpdated"));
  };

  const handleCancel = () => {
    setPreviewLogo(companyLogo);
    setPreviewLanding(landingImage);
    setShowConfirm(false);
  };

  const handleReset = (type) => {
    if (type === "logo") {
      localStorage.removeItem("companyLogo");
      setCompanyLogo("");
      setPreviewLogo("");
    } else {
      localStorage.removeItem("landingImage");
      setLandingImage("");
      setPreviewLanding("");
    }
    window.dispatchEvent(new Event("logoUpdated"));
  };

  return (
    <div className="logo-management">
      <h2>Logo Management</h2>
      <div className="logo-section">
        <h3>Company Logo</h3>
        <div className="logo-preview">
          {previewLogo ? (
            <img
              src={previewLogo}
              alt="Company Logo"
              className="preview-image"
            />
          ) : (
            <div className="placeholder">
              <FaImage />
              <span>No logo uploaded</span>
            </div>
          )}
        </div>
        <div className="logo-actions">
          <button
            className="upload-btn"
            onClick={() => logoInputRef.current?.click()}
          >
            <FaUpload />
            Upload Logo
          </button>
          {companyLogo && (
            <button className="reset-btn" onClick={() => handleReset("logo")}>
              <FaTrash />
              Reset
            </button>
          )}
        </div>
        <input
          ref={logoInputRef}
          type="file"
          accept="image/*"
          className="hidden-input"
          onChange={(e) => handleFileSelect("logo", e)}
        />
      </div>

      <div className="logo-section">
        <h3>Landing Page Image</h3>
        <div className="landing-preview">
          {previewLanding ? (
            <img
              src={previewLanding}
              alt="Landing Page"
              className="preview-image landing"
            />
          ) : (
            <div className="placeholder">
              <FaImage />
              <span>No image uploaded</span>
            </div>
          )}
        </div>
        <div className="logo-actions">
          <button
            className="upload-btn"
            onClick={() => landingInputRef.current?.click()}
          >
            <FaUpload />
            Upload Image
          </button>
          {landingImage && (
            <button
              className="reset-btn"
              onClick={() => handleReset("landing")}
            >
              <FaTrash />
              Reset
            </button>
          )}
        </div>
        <input
          ref={landingInputRef}
          type="file"
          accept="image/*"
          className="hidden-input"
          onChange={(e) => handleFileSelect("landing", e)}
        />
      </div>

      {showConfirm && (
        <div className="confirm-actions">
          <button className="save-btn" onClick={handleSave}>
            <FaCheck />
            Save Changes
          </button>
          <button className="cancel-btn" onClick={handleCancel}>
            <FaTimes />
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default LogoManagement;

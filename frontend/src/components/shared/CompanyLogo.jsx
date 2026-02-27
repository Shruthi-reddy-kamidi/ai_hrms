import React from "react";
import "./CompanyLogo.css";

const CompanyLogo = ({ size = "medium" }) => {
  const [imageError, setImageError] = React.useState(false);
  const companyLogo =
    localStorage.getItem("company_logo") || "/company-logo.png";

  // Size classes map
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-10 h-10",
    large: "w-12 h-12",
  };

  const handleError = () => {
    setImageError(true);
  };

  return (
    <div className={`company-logo ${sizeClasses[size]}`}>
      {imageError ? (
        <div className="company-logo-fallback">
          <span>HRMS</span>
        </div>
      ) : (
        <img
          src={companyLogo}
          alt="Company Logo"
          onError={handleError}
          className="company-logo-img"
        />
      )}
    </div>
  );
};

export default CompanyLogo;

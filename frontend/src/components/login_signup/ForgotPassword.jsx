import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Initial, 2: OTP, 3: New Password
  const [formData, setFormData] = useState({
    email: "",
    empId: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const validateEmail = (email) => {
    return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const validateEmpId = (empId) => {
    return empId.length >= 4; // Assuming employee IDs are at least 4 characters
  };

  const handleInitialSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!validateEmpId(formData.empId)) {
      setError("Please enter a valid Employee ID");
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          empId: formData.empId,
        }),
      });

      if (response.ok) {
        setStep(2); // Move to OTP verification
      } else {
        const data = await response.json();
        setError(data.message || "Failed to send OTP. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerification = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.otp || formData.otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          otp: formData.otp,
        }),
      });

      if (response.ok) {
        setStep(3); // Move to new password
      } else {
        const data = await response.json();
        setError(data.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.newPassword.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          newPassword: formData.newPassword,
        }),
      });

      if (response.ok) {
        // Password reset successful
        navigate("/login", {
          replace: true,
          state: {
            message:
              "Password reset successful. Please login with your new password.",
          },
        });
      } else {
        const data = await response.json();
        setError(data.message || "Failed to reset password. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div className={`auth-card fade-scale-enter`}>
        <div className="brand">
          <div className="logo">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="6"
                fill="white"
                fillOpacity="0.06"
              />
              <path
                d="M7 12c1.5-2 4-3 6-3s4.5 1 6 3"
                stroke="white"
                strokeOpacity="0.9"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="brand-text">EverHRMS</div>
        </div>

        <h3 className="title">Reset Password</h3>
        <div className="subtitle">Follow the steps to reset your password</div>

        {error && <div className="auth-error">{error}</div>}

        {step === 1 && (
          <form onSubmit={handleInitialSubmit} className="form">
            <div className="form-group input-row">
              <input
                className="input"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                required
              />
            </div>
            <div className="form-group input-row">
              <input
                className="input"
                type="text"
                name="empId"
                value={formData.empId}
                onChange={handleChange}
                placeholder="Employee ID"
                required
              />
            </div>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? <span className="spinner" /> : "Get OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleOTPVerification} className="form">
            <div className="form-group input-row">
              <input
                className="input"
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                required
              />
            </div>
            <p className="help-text">
              Please check your email for the OTP code
            </p>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? <span className="spinner" /> : "Verify OTP"}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handlePasswordReset} className="form">
            <div className="form-group input-row">
              <input
                className="input"
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="New password"
                required
              />
            </div>
            <div className="form-group input-row">
              <input
                className="input"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
              />
            </div>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? <span className="spinner" /> : "Reset Password"}
            </button>
          </form>
        )}

        <div className="helper">
          <button
            onClick={() => navigate("/login")}
            className="auth-link-button"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

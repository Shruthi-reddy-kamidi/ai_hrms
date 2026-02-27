// Signup.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authAPI } from "../../services/api";
import { FaEye, FaEyeSlash, FaMoon, FaSun } from "react-icons/fa";
import "../login_signup/auth.css"; // adjust path as needed

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [employeeId, setEmployeeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [enterClass, setEnterClass] = useState("");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme === "dark" ? "dark" : "light"
    );
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const t = setTimeout(() => setEnterClass("fade-scale-enter"), 8);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!name || !email || !password) {
      alert("Please fill all required fields");
      setIsLoading(false);
      return;
    }

    const newUser = {
      name,
      email,
      password,
      role,
      employeeId:
        role === "employee"
          ? employeeId || "EMP" + Math.floor(Math.random() * 10000)
          : "",
    };

    try {
      const response = await authAPI.signup(name, email, password, role);
      if (response && response.success) {
        alert("Signup successful!");
        navigate("/login");
        return;
      }
    } catch (err) {
      // fallback to localStorage
    }

    const existing = JSON.parse(localStorage.getItem("hrms_users") || "[]");
    if (existing.find((u) => u.email === email)) {
      alert("User already exists with that email.");
      setIsLoading(false);
      return;
    }

    existing.push(newUser);
    localStorage.setItem("hrms_users", JSON.stringify(existing));
    alert("Account created. You can sign in now.");
    setTimeout(() => navigate("/login"), 180);
  };

  return (
    <div className="auth-bg">
      <div className="controls">
        <button
          className="theme-toggle"
          aria-label="Toggle theme"
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          title="Toggle light / dark"
        >
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>
      </div>

      <div className={`auth-card ${enterClass}`}>
        <div className="brand">
          <div className="logo" aria-hidden>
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

        <h3 className="title">Create Account</h3>
        <div className="subtitle">Sign up to access the HR dashboard</div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              className="input"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              className="input"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group input-row">
            <input
              className="input"
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="input-icon" onClick={() => setShowPass((s) => !s)}>
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          <div className="form-group">
            <select
              className="input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          {role === "employee" && (
            <div className="form-group">
              <input
                className="input"
                placeholder="Employee ID (optional)"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
              />
            </div>
          )}

          <button className="btn" disabled={isLoading}>
            {isLoading ? <span className="spinner" /> : "Create account"}
          </button>

          <div className="switch-text">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

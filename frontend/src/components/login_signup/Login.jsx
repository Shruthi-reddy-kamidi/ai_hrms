// Login.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authAPI } from "../../services/api";
import { auth } from "../../services/auth";
import { FaEye, FaEyeSlash, FaMoon, FaSun } from "react-icons/fa";
// import "../styles/auth.css";
import "../login_signup/auth.css"; // adjust path as needed

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  // apply theme to root
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme === "dark" ? "dark" : "light"
    );
    localStorage.setItem("theme", theme);
  }, [theme]);

  // add fade-scale class on mount to animate
  const [enterClass, setEnterClass] = useState("");
  useEffect(() => {
    // small timeout to let CSS animate (gives effect on route change)
    const t = setTimeout(() => setEnterClass("fade-scale-enter"), 8);
    return () => clearTimeout(t);
  }, []);

  const getDashboardPath = (role) => {
    switch (role) {
      case "superadmin":
        return "/super_admin_db/dashboard";
      case "admin":
        return "/admin_db/dashboard";
      case "employee":
        return "/employee_db/dashboard";
      default:
        return "/";
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    let user = null;

    try {
      const response = await authAPI.login(email, password);
      if (response && response.success) user = response.user;
    } catch (err) {
      // fallback localStorage: check project-local user stores (hrms_users and demo_users)
      const hrmsUsers = JSON.parse(localStorage.getItem("hrms_users") || "[]");
      const demoUsers = JSON.parse(localStorage.getItem("demo_users") || "[]");
      const combined = hrmsUsers.concat(demoUsers);
      user =
        combined.find((u) => u.email === email && u.password === password) ||
        null;
    }

    if (!user) {
      alert("Invalid credentials. Please try again.");
      setIsLoading(false);
      return;
    }

    if (!user.id) user.id = Date.now().toString();

    // Use centralized auth helper so it dispatches the auth change event
    // and keeps behavior consistent across the app
    auth.login(user, user.role);

    // short delay so user sees success and animation
    setTimeout(() => {
      navigate(getDashboardPath(user.role), { replace: true });
    }, 150);
  }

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
            {/* simple SVG / brand mark - you can replace with image */}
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

        <h3 className="title">Welcome Back</h3>
        <div className="subtitle">Sign in to continue to your dashboard</div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group input-row">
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
            <div
              className="input-icon"
              onClick={() => setShowPass((s) => !s)}
              title={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          <button className="btn" type="submit" disabled={isLoading}>
            {isLoading ? <span className="spinner" /> : "Sign In"}
          </button>

          <div className="switch-text">
            Don't have an account? <Link to="/signup">Create account</Link>
          </div>

          <div className="helper">
            <Link
              to="/forgot-password"
              style={{ color: "inherit", textDecoration: "underline" }}
            >
              Forgot password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

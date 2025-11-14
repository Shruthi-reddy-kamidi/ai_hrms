import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// import App from './App'
import App from "./App.jsx";
import "./index.css";

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Apply theme early to avoid a flash of wrong theme before Navbar mounts
(function initTheme() {
  try {
    const saved = localStorage.getItem("hrms_theme");
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    const rootEl = document.documentElement;
    rootEl.classList.remove("theme-dark", "theme-light");
    rootEl.classList.add(theme === "dark" ? "theme-dark" : "theme-light");
  } catch (e) {
    // ignore
  }
})();

// Initialize demo users if they don't exist
if (!localStorage.getItem("demo_users")) {
  const demoUsers = [
    {
      email: "superadmin@demo.com",
      password: "super123",
      name: "Super Admin",
      role: "superadmin",
    },
    {
      email: "admin@demo.com",
      password: "admin123",
      name: "Admin User",
      role: "admin",
    },
    {
      email: "employee@demo.com",
      password: "emp123",
      name: "John Employee",
      role: "employee",
    },
  ];
  localStorage.setItem("demo_users", JSON.stringify(demoUsers));
}

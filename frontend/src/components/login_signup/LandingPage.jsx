import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import db from "../../assets/db.png";
import { FaChartLine, FaCalendarAlt, FaUsers, FaClock } from "react-icons/fa";
import ChatBot from "./ChatBot";
import "./LandingPage.css";

const initialContent = {
  companyName: "AI-HRMS",
  heroTitle: "Transform Your HR Management Experience",
  heroSubtitle:
    "Streamline your workforce management with our comprehensive HRMS solution. Powerful tools for attendance tracking, employee management, and performance analytics.",
  features: [
    {
      id: 1,
      title: "Employee Management",
      description: "Complete employee lifecycle management",
      icon: "FaUsers",
    },
    {
      id: 2,
      title: "Attendance Tracking",
      description: "Real-time attendance monitoring",
      icon: "FaCalendarAlt",
    },
    {
      id: 3,
      title: "Performance Analytics",
      description: "Comprehensive performance tracking",
      icon: "FaChartLine",
    },
    {
      id: 4,
      title: "Time Management",
      description: "Efficient time tracking system",
      icon: "FaClock",
    },
  ],
};

export default function LandingPage() {
  const [pageContent, setPageContent] = useState(initialContent);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("landing_page_content");
      if (stored) {
        const parsed = JSON.parse(stored);
        console.log("Loaded stored content:", parsed);
        setPageContent(parsed);
      } else {
        console.log("No stored content found, using defaults");
        localStorage.setItem("landing_page_content", JSON.stringify(initialContent));
      }
    } catch (error) {
      console.error("Error loading landing page content:", error);
    }
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case "FaUsers":
        return <FaUsers className="feature-icon" />;
      case "FaCalendarAlt":
        return <FaCalendarAlt className="feature-icon" />;
      case "FaChartLine":
        return <FaChartLine className="feature-icon" />;
      case "FaClock":
        return <FaClock className="feature-icon" />;
      default:
        return null;
    }
  };

  if (!pageContent) {
    console.log("No page content available, showing loading...");
    return <div>Loading...</div>;
  }

  return (
    <div className="landing-container">
      {/* Navigation Header */}
      <header className="nav-header">
        <div className="company-logo">
          <div className="logo-icon">
            <img
              src={localStorage.getItem("companyLogo") || logo}
              alt="HRMS Pro Logo"
              className="logo-img"
            />
          </div>
          <span className="company-name">{pageContent.companyName}</span>
        </div>
        <div className="nav-actions">
          <Link to="/login" className="nav-button login-btn">
            Login
          </Link>
          <Link to="/signup" className="nav-button signup-btn">
            Sign Up
          </Link>
        </div>
      </header>

      <main className="landing-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">{pageContent.heroTitle}</h1>
              <p className="hero-subtitle">{pageContent.heroSubtitle}</p>

              {/* Feature Grid */}
              <div className="features-grid">
                {pageContent.features.map((feature) => (
                  <div key={feature.id} className="feature-card">
                    {getIcon(feature.icon)}
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="dashboard-preview">
              <img
                src={localStorage.getItem("landingImage") || db}
                alt="HRMS Dashboard"
                className="preview-image"
              />
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Happy Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="benefits-section">
          <h2 className="section-title">Why Choose Our HRMS?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🚀</div>
              <h3>Quick Implementation</h3>
              <p>Get started in minutes with our intuitive setup process</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🔒</div>
              <h3>Data Security</h3>
              <p>Enterprise-grade security for your sensitive HR data</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📊</div>
              <h3>Advanced Analytics</h3>
              <p>Make data-driven decisions with powerful insights</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💡</div>
              <h3>AI-Powered</h3>
              <p>Smart automation and intelligent recommendations</p>
            </div>
          </div>
        </section>

        {/* Integration Section */}
        <section className="integration-section">
          <h2 className="section-title">Seamless Integrations</h2>
          <div className="integration-logos">
            <div className="integration-logo">Slack</div>
            <div className="integration-logo">Microsoft Teams</div>
            <div className="integration-logo">Google Workspace</div>
            <div className="integration-logo">Zoom</div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"Transformed our HR processes completely. Highly recommended!"</p>
              <div className="testimonial-author">- Sarah Johnson, HR Director</div>
            </div>
            <div className="testimonial-card">
              <p>"The best HRMS solution we've used in our 10 years of business."</p>
              <div className="testimonial-author">- Mike Chen, CEO</div>
            </div>
            <div className="testimonial-card">
              <p>"Excellent support team and feature-rich platform."</p>
              <div className="testimonial-author">- Lisa Wong, Operations Manager</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <h2>Ready to Transform Your HR Management?</h2>
          <p>Join thousands of companies already using our HRMS</p>
          <div className="cta-buttons">
            <Link to="/signup" className="cta-button primary">Get Started Free</Link>
            <button onClick={() => window.chatBot?.openChat()} className="cta-button secondary">
              Talk to an Expert
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Contact Us</h3>
              <p>Email: support@ai-hrms.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">Facebook</a>
              </div>
            </div>
            <div className="footer-section">
              <h3>Resources</h3>
              <div className="resource-links">
                <a href="#" className="resource-link">Documentation</a>
                <a href="#" className="resource-link">API Reference</a>
                <a href="#" className="resource-link">Blog</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 AI-HRMS. All rights reserved.</p>
          </div>
        </footer>
      </main>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}
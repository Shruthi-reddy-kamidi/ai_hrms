import React, { useState, useEffect } from "react";
import { Save, X, Upload } from "lucide-react";
import "./LandingPageManager.css";

function LandingPageManager() {
  const defaultContent = {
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
    ],
    footer: {
      contact: {
        email: "contact@ai-hrms.com",
        phone: "+1 (555) 123-4567",
      },
      socialLinks: [
        {
          id: 1,
          platform: "LinkedIn",
          url: "https://linkedin.com/company/ai-hrms",
        },
        { id: 2, platform: "Twitter", url: "https://twitter.com/ai_hrms" },
        { id: 3, platform: "Facebook", url: "https://facebook.com/ai.hrms" },
      ],
      resourceLinks: [
        { id: 1, title: "Privacy Policy", url: "/privacy" },
        { id: 2, title: "Terms of Service", url: "/terms" },
        { id: 3, title: "Contact Support", url: "/support" },
      ],
      copyright: "© 2025 AI-HRMS. All rights reserved.",
    },
    dashboardImage: null,
  };

  const [content, setContent] = useState(defaultContent);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const storedContent = localStorage.getItem("landing_page_content");
    if (storedContent) {
      setContent(JSON.parse(storedContent));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("landing_page_content", JSON.stringify(content));
    setIsEditing(false);
  };

  const handleFooterChange = (field, value) => {
    setContent((prev) => {
      const [section, key] = field.split(".");
      if (key) {
        return {
          ...prev,
          footer: {
            ...prev.footer,
            [section]: {
              ...prev.footer?.[section],
              [key]: value,
            },
          },
        };
      }
      return {
        ...prev,
        footer: {
          ...prev.footer,
          [field]: value,
        },
      };
    });
  };

  const handleSocialLinkChange = (index, field, value) => {
    setContent((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        socialLinks: prev.footer.socialLinks.map((link, i) =>
          i === index ? { ...link, [field]: value } : link
        ),
      },
    }));
  };

  const handleResourceLinkChange = (index, field, value) => {
    setContent((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        resourceLinks: prev.footer.resourceLinks.map((link, i) =>
          i === index ? { ...link, [field]: value } : link
        ),
      },
    }));
  };

  const addSocialLink = () => {
    setContent((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        socialLinks: [
          ...prev.footer.socialLinks,
          { id: Date.now(), platform: "", url: "" },
        ],
      },
    }));
  };

  const removeSocialLink = (index) => {
    setContent((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        socialLinks: prev.footer.socialLinks.filter((_, i) => i !== index),
      },
    }));
  };

  const addResourceLink = () => {
    setContent((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        resourceLinks: [
          ...prev.footer.resourceLinks,
          { id: Date.now(), title: "", url: "" },
        ],
      },
    }));
  };

  const removeResourceLink = (index) => {
    setContent((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        resourceLinks: prev.footer.resourceLinks.filter((_, i) => i !== index),
      },
    }));
  };

  return (
    <div className="landing-manager-container">
      <div className="manager-header">
        <h2>Landing Page Manager</h2>
        <div className="button-group">
          {isEditing ? (
            <>
              <button className="save-button" onClick={handleSave}>
                <Save size={20} />
                Save Changes
              </button>
              <button
                className="cancel-button"
                onClick={() => setIsEditing(false)}
              >
                <X size={20} />
                Cancel
              </button>
            </>
          ) : (
            <button className="edit-button" onClick={() => setIsEditing(true)}>
              Edit Content
            </button>
          )}
        </div>
      </div>

      <div className="content-sections">
        <section className="hero-section">
          <h3>Hero Section</h3>
          <div className="form-group">
            <label>Title</label>
            {isEditing ? (
              <input
                type="text"
                value={content.heroTitle}
                onChange={(e) =>
                  setContent((prev) => ({ ...prev, heroTitle: e.target.value }))
                }
                placeholder="Hero Title"
              />
            ) : (
              <p>{content.heroTitle}</p>
            )}
          </div>
          <div className="form-group">
            <label>Subtitle</label>
            {isEditing ? (
              <textarea
                value={content.heroSubtitle}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    heroSubtitle: e.target.value,
                  }))
                }
                placeholder="Hero Subtitle"
              />
            ) : (
              <p>{content.heroSubtitle}</p>
            )}
          </div>
        </section>

        <section className="footer-section">
          <h3>Footer Section</h3>

          <div className="footer-contact">
            <h4>Contact Information</h4>
            {isEditing ? (
              <>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={content?.footer?.contact?.email || ""}
                    onChange={(e) =>
                      handleFooterChange("contact.email", e.target.value)
                    }
                    placeholder="Contact Email"
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={content?.footer?.contact?.phone || ""}
                    onChange={(e) =>
                      handleFooterChange("contact.phone", e.target.value)
                    }
                    placeholder="Contact Phone"
                  />
                </div>
              </>
            ) : (
              <>
                <p>Email: {content?.footer?.contact?.email || "Not set"}</p>
                <p>Phone: {content?.footer?.contact?.phone || "Not set"}</p>
              </>
            )}
          </div>

          <div className="footer-social">
            <h4>Social Links</h4>
            {content?.footer?.socialLinks?.map((link, index) => (
              <div key={link.id} className="social-link-item">
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={link.platform}
                      onChange={(e) =>
                        handleSocialLinkChange(
                          index,
                          "platform",
                          e.target.value
                        )
                      }
                      placeholder="Platform (e.g., LinkedIn)"
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) =>
                        handleSocialLinkChange(index, "url", e.target.value)
                      }
                      placeholder="URL"
                    />
                    <button
                      className="remove-button"
                      onClick={() => removeSocialLink(index)}
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <p>
                    {link.platform}: {link.url}
                  </p>
                )}
              </div>
            ))}
            {isEditing && (
              <button className="add-button" onClick={addSocialLink}>
                Add Social Link
              </button>
            )}
          </div>

          <div className="footer-resources">
            <h4>Resource Links</h4>
            {content?.footer?.resourceLinks?.map((link, index) => (
              <div key={link.id} className="resource-link-item">
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={link.title}
                      onChange={(e) =>
                        handleResourceLinkChange(index, "title", e.target.value)
                      }
                      placeholder="Link Title"
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) =>
                        handleResourceLinkChange(index, "url", e.target.value)
                      }
                      placeholder="URL"
                    />
                    <button
                      className="remove-button"
                      onClick={() => removeResourceLink(index)}
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <p>
                    {link.title}: {link.url}
                  </p>
                )}
              </div>
            ))}
            {isEditing && (
              <button className="add-button" onClick={addResourceLink}>
                Add Resource Link
              </button>
            )}
          </div>

          <div className="footer-copyright">
            <h4>Copyright Text</h4>
            {isEditing ? (
              <input
                type="text"
                value={content?.footer?.copyright || ""}
                onChange={(e) =>
                  handleFooterChange("copyright", e.target.value)
                }
                placeholder="Copyright Text"
              />
            ) : (
              <p>
                {content?.footer?.copyright || "© 2025 All rights reserved."}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default LandingPageManager;

import React, { useState, useEffect } from "react";
import {
  Save,
  X,
  Users,
  Building,
  Shield,
  Settings,
  Image,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import superAdminCRUD from "../../services/superAdminCRUD";
import "./SystemSettings.css";

const SystemSettings = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    company: {
      name: "HRMS Company",
      address: "123 Business St.",
      phone: "123-456-7890",
      email: "admin@hrms.com",
      website: "www.hrmscompany.com",
      registrationNumber: "REG123456",
    },
    security: {
      passwordPolicy: {
        minLength: 8,
        requireSpecialChar: true,
        requireNumber: true,
        requireUppercase: true,
        expiryDays: 90,
      },
      sessionTimeout: 30, // minutes
      maxLoginAttempts: 3,
      twoFactorAuth: false,
      ipWhitelist: [],
    },
    departments: [
      { id: 1, name: "IT", head: "John Doe", employees: 25, budget: 500000 },
      { id: 2, name: "HR", head: "Jane Smith", employees: 15, budget: 300000 },
      {
        id: 3,
        name: "Finance",
        head: "Mike Johnson",
        employees: 20,
        budget: 400000,
      },
    ],
    roles: [
      {
        id: 1,
        name: "Employee",
        permissions: ["view_profile", "submit_leave", "view_attendance"],
      },
      {
        id: 2,
        name: "Admin",
        permissions: [
          "manage_employees",
          "approve_leave",
          "manage_attendance",
          "view_reports",
        ],
      },
      { id: 3, name: "Super Admin", permissions: ["all"] },
    ],
    system: {
      emailNotifications: true,
      backupFrequency: "daily",
      retentionPeriod: 30, // days
      maintenanceWindow: "00:00-02:00",
    },
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(settings);

  useEffect(() => {
    fetchSystemSettings();
  }, []);

  const fetchSystemSettings = async () => {
    try {
      const [companyInfo, securitySettings, departments, systemConfig] = await Promise.all([
        superAdminCRUD.getCompanyInfo(),
        superAdminCRUD.getSecuritySettings(),
        superAdminCRUD.getDepartments(),
        superAdminCRUD.getSystemConfig()
      ]);

      const dbSettings = {
        company: {
          name: companyInfo?.name || "HRMS Company",
          address: companyInfo?.address || "123 Business St.",
          phone: companyInfo?.phone || "123-456-7890",
          email: companyInfo?.email || "admin@hrms.com",
          website: companyInfo?.website || "www.hrmscompany.com",
          registrationNumber: companyInfo?.registration_number || "REG123456",
        },
        security: {
          passwordPolicy: {
            minLength: securitySettings?.password_min_length || 8,
            requireSpecialChar: true,
            requireNumber: true,
            requireUppercase: true,
            expiryDays: securitySettings?.password_expiry_days || 90,
          },
          sessionTimeout: securitySettings?.session_timeout || 30,
          maxLoginAttempts: securitySettings?.max_login_attempts || 3,
          twoFactorAuth: securitySettings?.two_factor_auth || false,
          ipWhitelist: [],
        },
        departments: departments?.map(dept => ({
          id: dept.id,
          name: dept.name,
          head: dept.head,
          employees: dept.employees,
          budget: dept.budget
        })) || settings.departments,
        system: {
          emailNotifications: systemConfig?.email_notifications ?? true,
          backupFrequency: systemConfig?.backup_frequency || "daily",
          retentionPeriod: systemConfig?.retention_period || 30,
          maintenanceWindow: systemConfig?.maintenance_window || "00:00-02:00",
        },
        roles: settings.roles // Keep existing roles for now
      };

      setSettings(dbSettings);
      setFormData(dbSettings);
    } catch (error) {
      console.error('Error fetching system settings:', error);
    }
  };

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSave = async () => {
    try {
      await Promise.all([
        superAdminCRUD.updateCompanyInfo(formData.company),
        superAdminCRUD.updateSecuritySettings({
          passwordMinLength: formData.security.passwordPolicy.minLength,
          sessionTimeout: formData.security.sessionTimeout,
          maxLoginAttempts: formData.security.maxLoginAttempts,
          passwordExpiryDays: formData.security.passwordPolicy.expiryDays,
          twoFactorAuth: formData.security.twoFactorAuth
        }),
        superAdminCRUD.updateDepartments(formData.departments),
        superAdminCRUD.updateSystemConfig(formData.system)
      ]);

      setSettings(formData);
      localStorage.setItem("system_settings", JSON.stringify(formData));
      setIsEditing(false);
      alert('System settings updated successfully!');
    } catch (error) {
      console.error('Error updating system settings:', error);
      alert('Failed to update system settings');
    }
  };

  return (
    <div className="system-settings-container">
      <div className="header">
        <h2>System Settings</h2>
        <div className="header-buttons">
          <button
            className="logo-button"
            onClick={() => navigate("/super_admin_db/logo-management")}
          >
            <Image size={16} />
            Logo Management
          </button>
          {!isEditing ? (
            <button className="edit-button" onClick={() => setIsEditing(true)}>
              Edit Settings
            </button>
          ) : (
            <div className="button-group">
              <button className="save-button" onClick={handleSave}>
                <Save size={16} />
                Save Changes
              </button>
              <button
                className="cancel-button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData(settings);
                }}
              >
                <X size={16} />
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <div className="card-header">
            <Building size={20} />
            <h3>Company Information</h3>
          </div>
          <div className="card-content">
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                value={formData.company.name}
                onChange={(e) =>
                  handleChange("company", "name", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                value={formData.company.address}
                onChange={(e) =>
                  handleChange("company", "address", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={formData.company.phone}
                onChange={(e) =>
                  handleChange("company", "phone", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.company.email}
                onChange={(e) =>
                  handleChange("company", "email", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Website</label>
              <input
                type="url"
                value={formData.company.website}
                onChange={(e) =>
                  handleChange("company", "website", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>Registration Number</label>
              <input
                type="text"
                value={formData.company.registrationNumber}
                onChange={(e) =>
                  handleChange("company", "registrationNumber", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="card-header">
            <Shield size={20} />
            <h3>Security Settings</h3>
          </div>
          <div className="card-content">
            <div className="form-group">
              <label>Minimum Password Length</label>
              <input
                type="number"
                value={formData.security.passwordPolicy.minLength}
                onChange={(e) =>
                  handleChange("security", "passwordPolicy", {
                    ...formData.security.passwordPolicy,
                    minLength: parseInt(e.target.value),
                  })
                }
                disabled={!isEditing}
                min="8"
              />
            </div>
            <div className="form-group">
              <label>Session Timeout (minutes)</label>
              <input
                type="number"
                value={formData.security.sessionTimeout}
                onChange={(e) =>
                  handleChange(
                    "security",
                    "sessionTimeout",
                    parseInt(e.target.value)
                  )
                }
                disabled={!isEditing}
                min="5"
              />
            </div>
            <div className="form-group">
              <label>Max Login Attempts</label>
              <input
                type="number"
                value={formData.security.maxLoginAttempts}
                onChange={(e) =>
                  handleChange(
                    "security",
                    "maxLoginAttempts",
                    parseInt(e.target.value)
                  )
                }
                disabled={!isEditing}
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Password Expiry (days)</label>
              <input
                type="number"
                value={formData.security.passwordPolicy.expiryDays}
                onChange={(e) =>
                  handleChange("security", "passwordPolicy", {
                    ...formData.security.passwordPolicy,
                    expiryDays: parseInt(e.target.value),
                  })
                }
                disabled={!isEditing}
                min="30"
              />
            </div>
            <div className="form-group">
              <label>Two-Factor Authentication</label>
              <select
                value={formData.security.twoFactorAuth.toString()}
                onChange={(e) =>
                  handleChange(
                    "security",
                    "twoFactorAuth",
                    e.target.value === "true"
                  )
                }
                disabled={!isEditing}
              >
                <option value="true">Enabled</option>
                <option value="false">Disabled</option>
              </select>
            </div>
            <div className="form-group">
              <label>IP Whitelist (comma-separated)</label>
              <input
                type="text"
                value={formData.security.ipWhitelist.join(", ")}
                onChange={(e) =>
                  handleChange(
                    "security",
                    "ipWhitelist",
                    e.target.value
                      .split(",")
                      .map((ip) => ip.trim())
                      .filter((ip) => ip)
                  )
                }
                disabled={!isEditing}
                placeholder="e.g., 192.168.1.1, 10.0.0.1"
              />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="card-header">
            <Users size={20} />
            <h3>Department Management</h3>
          </div>
          <div className="card-content">
            {formData.departments.map((dept, index) => (
              <div key={dept.id} className="department-item">
                <div className="form-group">
                  <label>Department Name</label>
                  <input
                    type="text"
                    value={dept.name}
                    onChange={(e) => {
                      const newDepts = [...formData.departments];
                      newDepts[index] = { ...dept, name: e.target.value };
                      setFormData((prev) => ({
                        ...prev,
                        departments: newDepts,
                      }));
                    }}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label>Department Head</label>
                  <input
                    type="text"
                    value={dept.head}
                    onChange={(e) => {
                      const newDepts = [...formData.departments];
                      newDepts[index] = { ...dept, head: e.target.value };
                      setFormData((prev) => ({
                        ...prev,
                        departments: newDepts,
                      }));
                    }}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label>Number of Employees</label>
                  <input
                    type="number"
                    value={dept.employees}
                    onChange={(e) => {
                      const newDepts = [...formData.departments];
                      newDepts[index] = {
                        ...dept,
                        employees: parseInt(e.target.value),
                      };
                      setFormData((prev) => ({
                        ...prev,
                        departments: newDepts,
                      }));
                    }}
                    disabled={!isEditing}
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Annual Budget</label>
                  <input
                    type="number"
                    value={dept.budget}
                    onChange={(e) => {
                      const newDepts = [...formData.departments];
                      newDepts[index] = {
                        ...dept,
                        budget: parseInt(e.target.value),
                      };
                      setFormData((prev) => ({
                        ...prev,
                        departments: newDepts,
                      }));
                    }}
                    disabled={!isEditing}
                    min="0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="settings-card">
          <div className="card-header">
            <Settings size={20} />
            <h3>System Configuration</h3>
          </div>
          <div className="card-content">
            <div className="form-group">
              <label>Email Notifications</label>
              <select
                value={formData.system.emailNotifications.toString()}
                onChange={(e) =>
                  handleChange(
                    "system",
                    "emailNotifications",
                    e.target.value === "true"
                  )
                }
                disabled={!isEditing}
              >
                <option value="true">Enabled</option>
                <option value="false">Disabled</option>
              </select>
            </div>
            <div className="form-group">
              <label>Backup Frequency</label>
              <select
                value={formData.system.backupFrequency}
                onChange={(e) =>
                  handleChange("system", "backupFrequency", e.target.value)
                }
                disabled={!isEditing}
              >
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <div className="form-group">
              <label>Data Retention Period (days)</label>
              <input
                type="number"
                value={formData.system.retentionPeriod}
                onChange={(e) =>
                  handleChange(
                    "system",
                    "retentionPeriod",
                    parseInt(e.target.value)
                  )
                }
                disabled={!isEditing}
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Maintenance Window</label>
              <input
                type="text"
                value={formData.system.maintenanceWindow}
                onChange={(e) =>
                  handleChange("system", "maintenanceWindow", e.target.value)
                }
                disabled={!isEditing}
                placeholder="HH:MM-HH:MM"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;

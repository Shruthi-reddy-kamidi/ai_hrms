import React, { useState, useEffect } from 'react';
import { BLOOD_GROUPS } from '../super_admin_db/Employee';
import superAdminCRUD from '../../services/superAdminCRUD';
import './CreateEmployee.css';
import { Eye, EyeOff } from 'lucide-react';

// Added Employee Roles
const EMPLOYEE_ROLES = ["Admin", "Manager", "Employee", "Super Admin"];

const CreateEmployee = ({ onClose, onSuccess, employee = null }) => {
  const [formData, setFormData] = useState({
    emp_id: '',
    emp_name: '',
    emp_email: '',
    emp_phone: '',
    emp_address: '',
    emp_dob: '',
    emp_blood_group: '',
    joining_date: new Date().toISOString().split('T')[0],
    status: true,
    login_email: '',
    login_password: '',
    emp_role: '', // Added role field
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordEdited, setIsPasswordEdited] = useState(false);

  useEffect(() => {
    if (employee) {
      console.log('Employee data for editing:', employee);
      setFormData({
        emp_id: employee.id || '',
        emp_name: employee.name || '',
        emp_email: employee.email || '',
        emp_phone: employee.phone || '',
        emp_address: employee.address || '',
        emp_dob: employee.dob || '',
        emp_blood_group: employee.blood || '',
        joining_date: employee.jod || new Date().toISOString().split('T')[0],
        status: employee.status === 'Active',
        login_email: employee.email || '',
        login_password: '********',
        emp_role: employee.emp_role || 'Employee',
      });
    } else {
      // Reset form for new employee
      setFormData({
        emp_id: '',
        emp_name: '',
        emp_email: '',
        emp_phone: '',
        emp_address: '',
        emp_dob: '',
        emp_blood_group: '',
        joining_date: new Date().toISOString().split('T')[0],
        status: true,
        login_email: '',
        login_password: '',
        emp_role: '',
      });
    }
  }, [employee]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'login_password') setIsPasswordEdited(true);

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const generateEmployeeId = () => {
    const timestamp = new Date().getTime().toString().slice(-4);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ES${timestamp}${random}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const passwordToSend =
      employee && !isPasswordEdited && formData.login_password === '********'
        ? undefined
        : formData.login_password;

    const employeeData = {
      emp_id: formData.emp_id || generateEmployeeId(),
      emp_name: formData.emp_name || null,
      emp_email: formData.emp_email || null,
      emp_phone: formData.emp_phone || null,
      emp_address: formData.emp_address || null,
      emp_dob: formData.emp_dob || null,
      emp_blood_group: formData.emp_blood_group || null,
      joining_date: formData.joining_date || new Date().toISOString().split('T')[0],
      login_email: formData.login_email || formData.emp_email,
      login_password: passwordToSend || 'defaultPassword123',
      emp_role: formData.emp_role || 'Employee',
      status: formData.status ? 1 : 0,
    };

    try {
      let result;
      if (employee) {
        result = await superAdminCRUD.updateEmployee(employee.id, employeeData);
      } else {
        result = await superAdminCRUD.createEmployee(employeeData);
      }

      if (onSuccess) onSuccess(result?.data || employeeData);
      onClose();
    } catch (err) {
      console.error('Error saving employee:', err);
      setError(err.message || 'Failed to save employee. Please check console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{employee ? 'Edit Employee' : 'Create Employee'}</h2>

          <div className="form-group">
            <label>Status</label>
            <label className="switch">
              <input
                type="checkbox"
                name="status"
                checked={formData.status}
                onChange={handleInputChange}
              />
              <span className="slider round"></span>
            </label>
          </div>

          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="form-grid">
            {/* Employee ID */}
            <div className="form-group">
              <label>Employee ID</label>
              <input
                type="text"
                name="emp_id"
                value={formData.emp_id}
                onChange={handleInputChange}
                placeholder="Enter employee ID"
                required
                disabled={Boolean(employee)}
                className={employee ? 'readonly' : ''}
              />
            </div>

            {/* Name */}
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="emp_name"
                value={formData.emp_name}
                onChange={handleInputChange}
                placeholder="Enter employee name"
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="emp_email"
                value={formData.emp_email}
                onChange={handleInputChange}
                placeholder="Enter email address"
                required
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="emp_phone"
                value={formData.emp_phone}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            {/* Address */}
            <div className="form-group full-width">
              <label>Address</label>
              <textarea
                name="emp_address"
                value={formData.emp_address}
                onChange={handleInputChange}
                placeholder="Enter address"
                required
              />
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="emp_dob"
                value={formData.emp_dob}
                onChange={handleInputChange}
              />
            </div>

            {/* Blood Group */}
            <div className="form-group">
              <label>Blood Group</label>
              <select
                name="emp_blood_group"
                value={formData.emp_blood_group}
                onChange={handleInputChange}
              >
                <option value="">Select Blood Group</option>
                {BLOOD_GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            {/* Employee Role */}
            <div className="form-group">
              <label>Employee Role</label>
              <select
                name="emp_role"
                value={formData.emp_role}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Role</option>
                {EMPLOYEE_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Joining Date */}
            <div className="form-group">
              <label>Joining Date</label>
              <input
                type="date"
                name="joining_date"
                value={formData.joining_date}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Login Email */}
            <div className="form-group">
              <label>Login Email</label>
              <input
                type="email"
                name="login_email"
                value={formData.login_email}
                onChange={handleInputChange}
                placeholder="Enter login email"
                required
              />
            </div>

            {/* Login Password */}
            <div className="form-group password-group">
              <label>Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="login_password"
                  value={formData.login_password}
                  onChange={handleInputChange}
                  placeholder={employee ? '********' : 'Enter password'}
                  required={!employee}
                />
                <span
                  className="password-toggle-icon"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="form-actions full-width">
              <button type="button" className="cancel-btn" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Saving...' : employee ? 'Update Employee' : 'Create Employee'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEmployee;

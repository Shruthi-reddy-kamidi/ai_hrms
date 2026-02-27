import React, { useState, useEffect } from 'react';
import { initialEmployeeState, BLOOD_GROUPS } from '../super_admin_db/Employee';
import { createEmployee, updateEmployee } from '../super_admin_db/employeeApi';
import './CreateEmployee.css';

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
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (employee) {
      // Format dates to YYYY-MM-DD for input fields
      const formattedEmployee = {
        ...employee,
        emp_dob: employee.emp_dob ? new Date(employee.emp_dob).toISOString().split('T')[0] : '',
        joining_date: employee.joining_date ? new Date(employee.joining_date).toISOString().split('T')[0] : ''
      };
      setFormData(formattedEmployee);
    }
  }, [employee]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const employeeData = {
        ...formData,
        emp_dob: formData.emp_dob || null,
        joining_date: formData.joining_date || new Date().toISOString().split('T')[0],
        status: Boolean(formData.status)
      };
      
      console.log('Submitting employee data:', employeeData);
      let result;
      
      if (employee) {
        // Update existing employee
        result = await updateEmployee(employeeData.emp_id, employeeData);
        console.log('Update response:', result);
      } else {
        // Create new employee
        result = await createEmployee(employeeData);
        console.log('Create response:', result);
      }

      if (onSuccess) {
        onSuccess(result?.data || employeeData);
      }
      onClose();
    } catch (err) {
      console.error('Error saving employee:', err);
      setError(err.message || 'Failed to save employee. Please check the console for more details.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{employee ? 'Edit Employee' : 'Create Employee'}</h2>
          <button type="button" className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Employee ID</label>
                <input
                  type="text"
                  name="emp_id"
                  value={formData.emp_id}
                  onChange={handleInputChange}
                  placeholder="Enter employee ID"
                  required
                  disabled={employee !== null}
                  className={employee !== null ? 'readonly' : ''}
                />
              </div>

              <div className="form-group">
                <label>Employee Name</label>
                <input
                  type="text"
                  name="emp_name"
                  value={formData.emp_name}
                  onChange={handleInputChange}
                  placeholder="Enter employee name"
                  required
                />
              </div>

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

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="emp_phone"
                  value={formData.emp_phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
                  required
                />
              </div>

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

              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="emp_dob"
                  value={formData.emp_dob}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Blood Group</label>
                <select
                  name="emp_blood_group"
                  value={formData.emp_blood_group}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Blood Group</option>
                  {BLOOD_GROUPS.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Date of Joining</label>
                <input
                  type="date"
                  name="joining_date"
                  value={formData.joining_date}
                  onChange={handleInputChange}
                  required
                />
              </div>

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
            </div>

            <div className="form-actions">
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
import React, { useState, useEffect } from "react";
import "../admin_db/EmployeeViewModal.css";

const EmployeeViewModal = ({ employee, onClose, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...employee });

  useEffect(() => {
    setFormData({ ...employee }); // update formData when a new employee is selected
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const { updateEmployee } = await import('./employeeApi');
      const updatedData = {
        emp_name: formData.name,
        emp_email: formData.email,
        emp_phone: formData.phone,
        emp_address: formData.address,
        emp_dob: formData.dob,
        emp_blood_group: formData.blood,
        joining_date: formData.jod,
        status: formData.status === 'Active' ? 1 : 0
      };
      await updateEmployee(formData.id, updatedData);
      if (onSave) onSave(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating employee:', error);
      alert('Failed to update employee');
    }
  };

  if (!employee) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content view-modal">
        <div className="modal-header">
          <h2>{isEditing ? "Edit Employee" : "Employee Details"}</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="employee-details">
          {/* Row 1 */}
          <div className="detail-row">
            <div className="detail-group">
              <label>Employee ID</label>
              {isEditing ? (
                <input
                  type="text"
                  name="id"
                  value={formData.id}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.id}</p>
              )}
            </div>
            <div className="detail-group">
              <label>Employee Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.name}</p>
              )}
            </div>
          </div>

          {/* Row 2 */}
          <div className="detail-row">
            <div className="detail-group">
              <label>Phone Number</label>
              {isEditing ? (
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.phone}</p>
              )}
            </div>
            <div className="detail-group">
              <label>Email</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.email}</p>
              )}
            </div>
          </div>

          {/* Row 3 */}
          <div className="detail-row">
            <div className="detail-group">
              <label>Date of Birth</label>
              {isEditing ? (
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.dob}</p>
              )}
            </div>
            <div className="detail-group">
              <label>Blood Group</label>
              {isEditing ? (
                <input
                  type="text"
                  name="blood"
                  value={formData.blood}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.blood}</p>
              )}
            </div>
          </div>

          {/* Row 4 */}
          <div className="detail-row">
            <div className="detail-group">
              <label>Date of Joining</label>
              {isEditing ? (
                <input
                  type="date"
                  name="jod"
                  value={formData.jod}
                  onChange={handleChange}
                />
              ) : (
                <p>{employee.jod}</p>
              )}
            </div>
            <div className="detail-group">
              <label>Status</label>
              {isEditing ? (
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              ) : (
                <p>{employee.status}</p>
              )}
            </div>
          </div>

          {/* Full width row */}
          <div className="detail-row full-width">
            <div className="detail-group">
              <label>Address</label>
              {isEditing ? (
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                />
              ) : (
                <p>{employee.address}</p>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {isEditing ? (
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>
          ) : (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
          )}
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeViewModal;

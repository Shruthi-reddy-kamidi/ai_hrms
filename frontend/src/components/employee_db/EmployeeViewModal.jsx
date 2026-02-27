import React from 'react';
import './EmployeeViewModal.css';

const EmployeeViewModal = ({ employee, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content view-modal">
        <div className="modal-header">
          <h2>Employee Details</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="employee-details">
          <div className="detail-row">
            <div className="detail-group">
              <label>Employee ID</label>
              <p>{employee.empId}</p>
            </div>
            <div className="detail-group">
              <label>Employee Name</label>
              <p>{employee.empName}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-group">
              <label>Phone Number</label>
              <p>{employee.empPhone}</p>
            </div>
            <div className="detail-group">
              <label>Email</label>
              <p>{employee.empEmail}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-group">
              <label>Date of Birth</label>
              <p>{employee.dob}</p>
            </div>
            <div className="detail-group">
              <label>Blood Group</label>
              <p>{employee.bloodGroup}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-group">
              <label>Date of Joining</label>
              <p>{employee.jod}</p>
            </div>
            <div className="detail-group">
              <label>Status</label>
              <p>{employee.status ? 'Active' : 'Inactive'}</p>
            </div>
          </div>

          <div className="detail-row full-width">
            <div className="detail-group">
              <label>Address</label>
              <p>{employee.address}</p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeViewModal;
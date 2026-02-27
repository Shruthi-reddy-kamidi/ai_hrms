import React, { useState, useEffect } from "react";
import employeeCRUD from "../../services/employeeCRUD";
import "./EmpLeave.css";

const EmpLeave = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newLeave, setNewLeave] = useState({
    startDate: "",
    endDate: "",
    leaveType: "annual",
    reason: "",
  });
  const [showForm, setShowForm] = useState(false);
  const userId = localStorage.getItem("userId");
  const empId = userId || '12'; // Default to demo employee ID
  
  console.log('Employee ID for leave requests:', empId);

  useEffect(() => {
    fetchEmployeeLeaves();
  }, []);

  const fetchEmployeeLeaves = async () => {
    try {
      console.log('Fetching leaves for empId:', empId);
      const leaves = await employeeCRUD.getEmployeeLeaves(empId);
      console.log('Received leaves:', leaves);
      setLeaves(leaves);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching leaves:", error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLeave((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Submitting leave request with empId:', empId);
      await employeeCRUD.submitLeaveRequest({
        ...newLeave,
        employeeId: empId || '12', // Default to demo employee ID
      });
      setShowForm(false);
      setNewLeave({
        startDate: "",
        endDate: "",
        leaveType: "annual",
        reason: "",
      });
      fetchEmployeeLeaves();
      alert('Leave request submitted successfully!');
    } catch (error) {
      console.error("Error submitting leave request:", error);
      alert('Failed to submit leave request. Please try again.');
    }
  };

  return (
    <div className="emp-leave-container">
      <div className="leave-main-content">
        <h1 className="leave-title">Leave Management</h1>

        <div className="leave-actions">
          <button
            className="new-leave-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel Request" : "New Leave Request"}
          </button>
        </div>

        {showForm && (
          <div className="leave-form-container">
            <h2>New Leave Request</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={newLeave.startDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={newLeave.endDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Leave Type</label>
                <select
                  name="leaveType"
                  value={newLeave.leaveType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="annual">Annual Leave</option>
                  <option value="sick">Sick Leave</option>
                  <option value="personal">Personal Leave</option>
                  <option value="unpaid">Unpaid Leave</option>
                </select>
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea
                  name="reason"
                  value={newLeave.reason}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">
                Submit Request
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="leave-table-container">
            <h2>Leave History</h2>
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((leave, index) => (
                  <tr key={index}>
                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                    <td>{leave.leaveType}</td>
                    <td>
                      <span
                        className={`status-badge ${(
                          leave.status || ""
                        ).toLowerCase()}`}
                      >
                        {leave.status}
                      </span>
                    </td>
                    <td>{leave.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmpLeave;

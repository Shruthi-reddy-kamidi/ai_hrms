import React, { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaChartPie,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";
import adminCRUD from "../../services/adminCRUD";
import "./AdminLeaveManagement.css";

export default function AdminLeaveManagement() {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    rejected: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch leave data on component mount
  useEffect(() => {
    fetchLeaveData();
  }, []);

  const fetchLeaveData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminCRUD.getLeaveHistory();
      console.log('Fetched leave data:', data);
      
      // Transform API data to component format
      const transformedData = Array.isArray(data) ? data.map(leave => ({
        id: leave.id,
        employeeName: leave.employeeName || `Employee ${leave.empId}`,
        department: leave.designation || "Department",
        leaveType: leave.leaveType || "Leave",
        startDate: leave.startDate,
        endDate: leave.endDate,
        status: leave.status || "Pending",
        empId: leave.empId,
        reason: leave.reason
      })) : [];
      
      setLeaveRequests(transformedData);
      
      // Calculate stats
      const total = transformedData.length;
      const approved = transformedData.filter(r => r.status === 'Approved').length;
      const rejected = transformedData.filter(r => r.status === 'Rejected').length;
      const pending = transformedData.filter(r => r.status === 'Pending').length;
      
      setStats({ total, approved, rejected, pending });
    } catch (err) {
      console.error('Error fetching leave data:', err);
      setError(err.message || 'Failed to fetch leave data');
      setLeaveRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (data) => {
    const total = data.length;
    const approved = data.filter((r) => r.status === "Approved").length;
    const rejected = data.filter((r) => r.status === "Rejected").length;
    const pending = data.filter((r) => r.status === "Pending").length;

    setStats({ total, approved, rejected, pending });
  };

  const handleAction = async (id, newStatus) => {
    try {
      await adminCRUD.updateLeave(id, { status: newStatus });
      const updated = leaveRequests.map((r) =>
        r.id === id ? { ...r, status: newStatus } : r
      );
      setLeaveRequests(updated);
      updateStats(updated);
    } catch (error) {
      console.error('Error updating leave status:', error);
      alert('Failed to update leave status');
    }
  };

  return (
    <div className="admin-leave-container">
      <h2 className="dashboard-title">Admin Leave Management</h2>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card total">
          <FaUsers size={30} />
          <div>
            <h4>Total Requests</h4>
            <p>{stats.total}</p>
          </div>
        </div>
        <div className="card approved">
          <FaCheckCircle size={30} />
          <div>
            <h4>Approved</h4>
            <p>{stats.approved}</p>
          </div>
        </div>
        <div className="card rejected">
          <FaTimesCircle size={30} />
          <div>
            <h4>Rejected</h4>
            <p>{stats.rejected}</p>
          </div>
        </div>
        <div className="card pending">
          <FaCalendarAlt size={30} />
          <div>
            <h4>Pending</h4>
            <p>{stats.pending}</p>
          </div>
        </div>
      </div>

      {/* Leave Table */}
      <div className="leave-table-container">
        <h3>All Leave Requests</h3>
        <table className="leave-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Leave Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((req) => (
              <tr key={req.id}>
                <td>{req.employeeName}</td>
                <td>{req.department}</td>
                <td>{req.leaveType}</td>
                <td>{req.startDate}</td>
                <td>{req.endDate}</td>
                <td>
                  <span className={`status ${req.status.toLowerCase()}`}>
                    {req.status}
                  </span>
                </td>
                <td>
                  {req.status === "Pending" ? (
                    <div className="actions">
                      <button
                        className="approve-btn"
                        onClick={() => handleAction(req.id, "Approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleAction(req.id, "Rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className={`status ${req.status.toLowerCase()}`}>
                      {req.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Simple Chart Section */}
      <div className="chart-section">
        <h3>
          <FaChartPie /> Leave Overview
        </h3>
        <div className="chart-bar">
          <div
            className="bar approved-bar"
            style={{ width: `${(stats.approved / stats.total) * 100 || 0}%` }}
          ></div>
          <div
            className="bar rejected-bar"
            style={{ width: `${(stats.rejected / stats.total) * 100 || 0}%` }}
          ></div>
          <div
            className="bar pending-bar"
            style={{ width: `${(stats.pending / stats.total) * 100 || 0}%` }}
          ></div>
        </div>
        <div className="chart-legend">
          <span className="legend approved">Approved</span>
          <span className="legend rejected">Rejected</span>
          <span className="legend pending">Pending</span>
        </div>
      </div>
    </div>
  );
}

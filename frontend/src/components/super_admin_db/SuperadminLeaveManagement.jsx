import React, { useState, useEffect } from "react";
import "./SuperadminLeaveManagement.css";
import superAdminCRUD from "../../services/superAdminCRUD";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const SuperadminLeaveManagement = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());

  const TOTAL_LEAVE_ENTITLEMENT = 12;
  const COLORS = ["#2ecc71", "#f1c40f", "#e74c3c"];

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
      console.error('Error formatting date:', dateString, e);
      return 'N/A';
    }
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return 0;
    try {
      // Parse dates safely - handle both ISO string and date object
      const startDate = new Date(start);
      const endDate = new Date(end);
      
      // Check if dates are valid
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return 0;
      }
      
      const days = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      return isNaN(days) ? 0 : days;
    } catch (e) {
      console.error('Error calculating days:', e, start, end);
      return 0;
    }
  };

  // Fetch leaves from database
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const data = await superAdminCRUD.getLeaveHistory();
      console.log('Raw API data:', data);
      const formattedLeaves = data.map((leave) => ({
        id: leave.id,
        employeeId: leave.employeeId || leave.emp_id,
        employeeName: leave.employeeName || leave.emp_name || leave.employeeId || leave.emp_id,
        employeePhone: leave.employeePhone || leave.emp_phone || '-',
        employeeEmail: leave.employeeEmail || leave.emp_email || '-',
        designation: leave.designation || leave.emp_role || '-',
        joiningDate: leave.joiningDate || leave.joining_date || '-',
        leaveType: leave.leaveType || leave.leave_type,
        startDate: leave.startDate || leave.start_date,
        endDate: leave.endDate || leave.end_date,
        status: leave.status,
        reason: leave.reason,
      }));
      console.log('Formatted leaves:', formattedLeaves);
      setLeaves(formattedLeaves);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching leave history:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filteredLeaves = leaves.filter((leave) => {
    const q = (search || "").toString().toLowerCase();
    const matchesSearch =
      (leave.employeeId || "").toString().toLowerCase().includes(q) ||
      (leave.reason || "").toString().toLowerCase().includes(q);
    const matchesStatus =
      filterStatus === "all" ||
      (leave.status || "").toString().toLowerCase() === filterStatus;
    const matchesType =
      filterType === "all" ||
      (leave.leaveType || "").toString().toLowerCase() === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const statusData = [
    {
      name: "Approved",
      value: filteredLeaves.filter((l) => l.status === "Approved").length,
    },
    {
      name: "Pending",
      value: filteredLeaves.filter((l) => l.status === "Pending").length,
    },
    {
      name: "Rejected",
      value: filteredLeaves.filter((l) => l.status === "Rejected").length,
    },
  ];

  const barData = leaves.map((l) => ({ name: l.employeeName || l.employeeId, leaves: 1 }));

  const openHistory = (employeeName) => {
    setSelectedEmployee(employeeName);
    setShowHistory(true);
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await superAdminCRUD.updateLeave(id, { status: newStatus });
      const updated = leaves.map((l) =>
        l.id === id ? { ...l, status: newStatus } : l
      );
      setLeaves(updated);
    } catch (error) {
      console.error('Error updating leave status:', error);
      alert('Failed to update leave status');
    }
  };

  const employeeHistory = leaves
    .filter((l) => l.employeeId === selectedEmployee)
    .slice(-5)
    .reverse();

  const calculateUsedLeaves = (employeeId) => {
    const approved = leaves.filter(
      (l) => l.employeeId === employeeId && l.status === "Approved"
    );
    return approved.reduce(
      (sum, leave) => sum + calculateDays(leave.startDate, leave.endDate),
      0
    );
  };

  return (
    <div className="superadmin-leave-container">
      <h1 className="page-title">Super Admin Leave Management</h1>

      {/* Summary Panel */}
      <div className="summary-panel">
        <div className="summary-card approved">
          <h3>{leaves.filter((l) => l.status === "Approved").length}</h3>
          <p>Approved Leaves</p>
        </div>
        <div className="summary-card pending">
          <h3>{leaves.filter((l) => l.status === "Pending").length}</h3>
          <p>Pending Leaves</p>
        </div>
        <div className="summary-card rejected">
          <h3>{leaves.filter((l) => l.status === "Rejected").length}</h3>
          <p>Rejected Leaves</p>
        </div>
      </div>

      {/* Filters in one row */}
      <div className="filters-container compact-filters">
        <input
          type="text"
          placeholder="Search name or ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar small"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-dropdown"
        >
          <option value="all">All Status</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="filter-dropdown"
        >
          <option value="all">All Types</option>
          <option value="annual">Annual</option>
          <option value="sick">Sick</option>
          <option value="casual">Casual</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </div>

      {/* Charts Row */}
      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-box">
          <h2>Leave Status Overview</h2>
          <PieChart width={250} height={250}>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div className="chart-box">
          <h2>Leaves by Employee</h2>
          <BarChart width={250} height={250} data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="leaves" fill="#8884d8" />
          </BarChart>
        </div>

        {/* ✅ Enhanced Calendar with Highlighted Leave Days */}
        <div className="chart-box">
          <h2>Leave Calendar</h2>
          <Calendar
            value={calendarDate}
            onChange={setCalendarDate}
            tileContent={({ date }) => {
              const dayLeaves = leaves.filter((leave) => {
                const start = new Date(leave.startDate);
                const end = new Date(leave.endDate);
                return date >= start && date <= end;
              });
              if (dayLeaves.length === 0) return null;

              const statusColors = {
                Approved: "#2ecc71",
                Pending: "#f1c40f",
                Rejected: "#e74c3c",
              };

              return (
                <div className="dot-container">
                  {dayLeaves.slice(0, 3).map((l, i) => (
                    <span
                      key={i}
                      className="status-dot"
                      style={{ background: statusColors[l.status] }}
                    ></span>
                  ))}
                </div>
              );
            }}
          />
        </div>
      </div>

      {/* Leave Table */}
      <div className="leave-table-container">
        <h2>Leave Requests</h2>
        <table className="leave-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Leave Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Days</th>
              <th>Status</th>
              <th>Reason</th>
              <th>Balance</th>
              <th>Change Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employeeId || 'N/A'}</td>
                <td>{leave.employeeName || 'N/A'}</td>
                <td>{leave.employeePhone || '-'}</td>
                <td>{leave.leaveType || 'N/A'}</td>
                <td>{formatDate(leave.startDate)}</td>
                <td>{formatDate(leave.endDate)}</td>
                <td>{calculateDays(leave.startDate, leave.endDate)}</td>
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
                <td>
                  {TOTAL_LEAVE_ENTITLEMENT -
                    calculateUsedLeaves(leave.employeeId)}{" "}
                  / {TOTAL_LEAVE_ENTITLEMENT}
                </td>
                <td>
                  {leave.status === 'Pending' ? (
                    <div className="action-buttons">
                      <button 
                        className="approve-btn"
                        onClick={() => updateStatus(leave.id, 'Approved')}
                      >
                        Approve
                      </button>
                      <button 
                        className="reject-btn"
                        onClick={() => updateStatus(leave.id, 'Rejected')}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <select
                      value={leave.status}
                      onChange={(e) => updateStatus(leave.id, e.target.value)}
                      className="status-dropdown"
                    >
                      <option value="Approved">Approved</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  )}
                </td>
                <td>
                  <button
                    className="history-btn"
                    onClick={() => openHistory(leave.employeeId)}
                  >
                    History
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* History Modal */}
      {showHistory && (
        <div className="modal-overlay" onClick={() => setShowHistory(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-x" onClick={() => setShowHistory(false)}>
              ❌
            </span>
            <h2>{selectedEmployee}'s Last 5 Leaves</h2>
            {employeeHistory.length > 0 ? (
              <table className="leave-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Days</th>
                    <th>Status</th>
                    <th>Reason</th>
                    <th>Change</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeHistory.map((leave, i) => (
                    <tr key={i}>
                      <td>{leave.leaveType || 'N/A'}</td>
                      <td>{formatDate(leave.startDate)}</td>
                      <td>{formatDate(leave.endDate)}</td>
                      <td>{calculateDays(leave.startDate, leave.endDate)}</td>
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
                      <td>
                        <select
                          value={leave.status}
                          onChange={(e) =>
                            updateStatus(leave.id, e.target.value)
                          }
                          className="status-dropdown"
                        >
                          <option value="Approved">Approved</option>
                          <option value="Pending">Pending</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No previous leaves found.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperadminLeaveManagement;

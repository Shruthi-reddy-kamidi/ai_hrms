import { useState, useMemo, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Users, Clock, UserCheck } from "lucide-react";
import "../admin_db/AdminClock.css";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import adminCRUD from '../../services/adminCRUD';

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A28CF4",
  "#FF6B6B",
];

export default function HRDashboard() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch attendance data on component mount
  useEffect(() => {
    fetchAttendanceData();
  }, []);

  const fetchAttendanceData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminCRUD.getClockInOut();
      console.log('Fetched clockinout data:', data);
      
      // Transform clockinout data to match component expectations
      const transformedData = Array.isArray(data) ? data.map(record => ({
        id: record.id,
        empId: record.emp_id,
        name: record.emp_name || `Employee ${record.emp_id}`,
        role: "Employee",
        team: "Team",
        date: record.date ? new Date(record.date).toLocaleDateString() : '-',
        clockIn: record.clock_in ? new Date(record.clock_in).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : null,
        clockOut: record.clock_out ? new Date(record.clock_out).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : null,
        hours: record.total_hours || 0,
        status: record.clock_out ? "Present" : "Pending",
        shift: "09:00 - 17:00",
      })) : [];
      
      setRecords(transformedData);
    } catch (err) {
      console.error('Error fetching clockinout data:', err);
      setError(err.message || 'Failed to fetch clockinout data');
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const [leaveRequests, setLeaveRequests] = useState([]);
  const [editShiftId, setEditShiftId] = useState(null);
  const [newShiftValue, setNewShiftValue] = useState("");

  const handleShiftEdit = (id, value) => {
    setEditShiftId(id);
    setNewShiftValue(value);
  };

  const handleShiftSave = (id) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, shift: newShiftValue } : r))
    );
    setEditShiftId(null);
    setNewShiftValue("");
  };

  const updateLeaveStatus = (id, status) => {
    setLeaveRequests((prev) =>
      prev.map((lr) => (lr.id === id ? { ...lr, status } : lr))
    );
  };

  const performanceData = useMemo(
    () => records.map((r) => ({ name: r.name, hours: r.hours })),
    [records]
  );

  return (
    <div className="dashboard-container">
      <h2>HR Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid-3-cols">
        <div className="card">
          <div className="card-icon bg-blue">
            <Users size={28} />
          </div>
          <div>
            <h4>Total Employees</h4>
            <p>{records.length}</p>
          </div>
        </div>
        <div className="card">
          <div className="card-icon bg-green">
            <UserCheck size={28} />
          </div>
          <div>
            <h4>Present Today</h4>
            <p>{records.filter((r) => r.status === "Present").length}</p>
          </div>
        </div>
        <div className="card">
          <div className="card-icon bg-red">
            <Clock size={28} />
          </div>
          <div>
            <h4>Absent Today</h4>
            <p>{records.filter((r) => r.status === "Absent").length}</p>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="chart-card">
        <h3>Employee Performance (Hours Worked)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={performanceData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="hours">
              {performanceData.map((e, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Attendance Table */}
      <div className="table-card">
        <h3>Employee Attendance & Shift Timings</h3>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Emp ID</th>
                <th>Name</th>
                <th>Date</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Hours</th>
                <th>Status</th>
                <th>Shift</th>
                <th>Edit Shift</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id}>
                  <td>{r.empId}</td>
                  <td>{r.name}</td>
                  <td>{r.date}</td>
                  <td>{r.clockIn || "-"}</td>
                  <td>{r.clockOut || "-"}</td>
                  <td>{r.hours}</td>
                  <td>
                    <span
                      className={`status ${(r.status || "").toLowerCase()}`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td>
                    {editShiftId === r.id ? (
                      <input
                        type="text"
                        value={newShiftValue}
                        onChange={(e) => setNewShiftValue(e.target.value)}
                      />
                    ) : (
                      r.shift
                    )}
                  </td>
                  <td>
                    {editShiftId === r.id ? (
                      <button
                        className="btn btn-green"
                        onClick={() => handleShiftSave(r.id)}
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        className="btn btn-blue"
                        onClick={() => handleShiftEdit(r.id, r.shift)}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leave Requests */}
      <div className="table-card leave-section">
        <h3>Leave Requests</h3>
        <div className="table-responsive">
          <table className="leave-table">
            <thead>
              <tr>
                <th>Emp ID</th>
                <th>Name</th>
                <th>Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaveRequests.map((lr) => (
                <tr key={lr.id}>
                  <td>{lr.empId}</td>
                  <td>{lr.name}</td>
                  <td>{lr.leaveDate}</td>
                  <td>{lr.reason}</td>
                  <td>
                    <span
                      className={`status ${(lr.status || "").toLowerCase()}`}
                    >
                      {lr.status}
                    </span>
                  </td>
                  <td className="actions">
                    {lr.status === "Pending" ? (
                      <div className="action-btns">
                        <button
                          className="btn btn-green"
                          onClick={() => updateLeaveStatus(lr.id, "Approved")}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-red"
                          onClick={() => updateLeaveStatus(lr.id, "Rejected")}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="no-action">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

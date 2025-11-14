import React, { useState, useMemo, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import superAdminCRUD from "../../services/superAdminCRUD";
import {
  Users,
  Clock,
  UserCheck,
  LogIn,
  LogOut,
  CalendarDays,
} from "lucide-react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./SuperadminClock.css";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ClockDashboard = ({ role = "SuperAdmin" }) => {
  const [date, setDate] = useState(new Date());
  const [visibleRecords, setVisibleRecords] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentCount: 0,
    absentCount: 0,
    averageHours: 0,
  });

  // Format date to YYYY-MM-DD
  const formatDate = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Fetch clock data for selected date
  const fetchClockDataByDate = async (selectedDate) => {
    try {
      setLoading(true);
      const dateStr = formatDate(selectedDate);
      
      // Fetch clock in/out records - if no date selected, get all records
      const clockData = dateStr === formatDate(new Date()) ? 
        await superAdminCRUD.getClockInOut() : 
        await superAdminCRUD.getClockInOutByDate(dateStr);
      setRecords(clockData);
      setCurrentPage(1);
      
      // Fetch statistics for the date
      const statsData = await superAdminCRUD.getAttendanceStatistics(dateStr);
      console.log('Stats data received:', statsData);
      setStats({
        totalEmployees: statsData.totalEmployees || 0,
        presentCount: statsData.presentCount || 0,
        absentCount: statsData.absentCount || 0,
        averageHours: statsData.averageHours || 0,
      });
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching clock data:", error);
      setRecords([]);
      setStats({
        totalEmployees: 0,
        presentCount: 0,
        absentCount: 0,
        averageHours: 0,
      });
      setLoading(false);
    }
  };

  // Fetch initial data
  useEffect(() => {
    fetchClockDataByDate(date);
  }, [date]);

  useEffect(() => {
    setVisibleRecords(records);
  }, [records]);

  const chartData = useMemo(
    () => [
      { name: "Present", value: stats.presentCount },
      { name: "Half Day", value: visibleRecords.filter(r => r.status === 'Half Day').length },
      { name: "Absent", value: stats.absentCount },
    ],
    [stats.presentCount, stats.absentCount, visibleRecords]
  );

  // Pagination
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedRecords = visibleRecords.slice(startIndex, endIndex);

  // Helper calculations
  const calcBreak = (record) => {
    if (!record.clock_in || !record.clock_out) return "0 hr";
    const inTime = new Date(record.clock_in);
    const outTime = new Date(record.clock_out);
    const workMinutes = (outTime - inTime) / (1000 * 60);
    const breakMinutes = workMinutes - (record.total_hours * 60);
    return breakMinutes > 0 ? `${(breakMinutes / 60).toFixed(1)} hr` : "0 hr";
  };

  const calcLoginHours = (hours) => hours || "0.00";
  const calcOvertime = (hours) => (hours && hours > 8 ? (hours - 8).toFixed(2) : "0");

  return (
    <div className="clock-dashboard">
      {/* Summary Section */}
      <div className="summary-grid">
        <div className="summary-card">
          <Users className="summary-icon users" />
          <div>
            <h4>{stats.totalEmployees}</h4>
            <p>Total Employees</p>
          </div>
        </div>
        <div className="summary-card">
          <UserCheck className="summary-icon present" />
          <div>
            <h4>{stats.presentCount}</h4>
            <p>Present</p>
          </div>
        </div>
        <div className="summary-card">
          <Clock className="summary-icon absent" />
          <div>
            <h4>{stats.absentCount}</h4>
            <p>Absent</p>
          </div>
        </div>
        <div className="summary-card">
          <Clock className="summary-icon halfday" />
          <div>
            <h4>{visibleRecords.filter(r => r.status === 'Half Day').length}</h4>
            <p>Half Day</p>
          </div>
        </div>
        <div className="summary-card">
          <LogIn className="summary-icon avg" />
          <div>
            <h4>{(stats.averageHours || 0).toFixed(1)} hrs</h4>
            <p>Average Hours</p>
          </div>
        </div>
      </div>

      {/* Chart + Calendar Section */}
      <div className="chart-calendar-grid">
        <div className="chart-card">
          <h3>Attendance Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value">
                <Cell fill="#4CAF50" />
                <Cell fill="#FF9800" />
                <Cell fill="#F44336" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="calendar-card">
          <h3>
            <CalendarDays className="cal-icon" /> Calendar
          </h3>
          <Calendar
            value={date}
            onChange={setDate}
            className="modern-calendar"
          />
        </div>
      </div>

      {/* Table Section with Pagination */}
      <div className="table-card">
        <h3>
          {role === "Employee"
            ? "My Attendance Records"
            : "Clock In / Clock Out Records"}
        </h3>

        {/* Pagination Controls */}
        <div className="table-controls">
          <div>
            <label>Rows: </label>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {[5, 10, 15, 20].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="table-pagination-info">
            Showing{" "}
            <strong>
              {startIndex + 1} - {Math.min(endIndex, visibleRecords.length)}
            </strong>{" "}
            of <strong>{visibleRecords.length}</strong>
          </div>
          <div className="table-pagination-btns">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            >
              Prev
            </button>
            <button
              disabled={endIndex >= visibleRecords.length}
              onClick={() =>
                setCurrentPage((p) =>
                  endIndex < visibleRecords.length ? p + 1 : p
                )
              }
            >
              Next
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              {role === "Employee" ? (
                <tr>
                  <th>Name</th>
                  <th>Date</th>
                  <th>Clock In</th>
                  <th>Clock Out</th>
                  <th>Break Time</th>
                  <th>Login Hours</th>
                  <th>Over Time</th>
                  <th>Status</th>
                </tr>
              ) : (
                <tr>
                  <th>S.No</th>
                  <th>Emp ID</th>
                  <th>Emp Name</th>
                  <th>Date</th>
                  <th>Clock In</th>
                  <th>Clock Out</th>
                  <th>Break Time</th>
                  <th>Login Hours</th>
                  <th>Over Time</th>
                  <th>Status</th>
                  <th>Super Admin</th>
                </tr>
              )}
            </thead>
            <tbody>
              {paginatedRecords.length > 0 ? (
                paginatedRecords.map((r, idx) => {
                  const workHours = Number(r.total_hours) || 0;
                  const breakTime = calcBreak(r);
                  const loginHours = calcLoginHours(workHours);
                  const overTime = calcOvertime(workHours);
                  const rowNum = startIndex + idx + 1;
                  
                  return (
                    <tr key={r.id || idx}>
                      {role === "Employee" ? (
                        <>
                          <td>{r.emp_name || '-'}</td>
                          <td>{r.date ? new Date(r.date).toLocaleDateString() : '-'}</td>
                          <td>{r.clock_in ? new Date(r.clock_in).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "-"}</td>
                          <td>{r.clock_out ? new Date(r.clock_out).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "-"}</td>
                          <td>{breakTime}</td>
                          <td>{loginHours}</td>
                          <td>{overTime}</td>
                          <td>
                            <span className={`status ${r.status === 'Present' ? 'present' : (r.status === 'Half Day' ? 'halfday' : 'absent')}`}>
                              {r.status || 'Absent'}
                            </span>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{rowNum}</td>
                          <td>{r.emp_id || '-'}</td>
                          <td>{r.emp_name || '-'}</td>
                          <td>{r.date ? new Date(r.date).toLocaleDateString() : '-'}</td>
                          <td>{r.clock_in ? new Date(r.clock_in).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "-"}</td>
                          <td>{r.clock_out ? new Date(r.clock_out).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "-"}</td>
                          <td>{breakTime}</td>
                          <td>{loginHours}</td>
                          <td>{overTime}</td>
                          <td>
                            <span className={`status ${r.status === 'Present' ? 'present' : (r.status === 'Half Day' ? 'halfday' : 'absent')}`}>
                              {r.status || 'Absent'}
                            </span>
                          </td>
                          <td>Admin</td>
                        </>
                      )}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={role === "Employee" ? 8 : 11} style={{ textAlign: 'center', padding: '20px' }}>
                    {loading ? 'Loading...' : 'No records found for selected date'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClockDashboard;
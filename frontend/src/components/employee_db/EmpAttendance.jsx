import React, { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";
import "./EmpAttendance.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AttendanceDashboard = ({ employee }) => {
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);
  const [breakTime, setBreakTime] = useState(0);
  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleClockIn = () => {
    const now = new Date();
    setClockInTime(now);
    setIsClockedIn(true);
    setPopupMessage(`Clocked in at ${now.toLocaleTimeString()}`);
    showTemporaryPopup();
  };

  const handleClockOut = () => {
    const now = new Date();
    setClockOutTime(now);
    setIsClockedIn(false);
    setAttendanceLogs([
      ...attendanceLogs,
      { clockIn: clockInTime, clockOut: now, breakTime },
    ]);
    setPopupMessage(`Clocked out at ${now.toLocaleTimeString()}`);
    showTemporaryPopup();
  };

  const handleBreak = () => {
    if (breakTime >= 60) {
      alert("Maximum break time reached (1 hour)");
      return;
    }
    setBreakTime((prev) => prev + 10);
    setPopupMessage(`Break time added: ${breakTime + 10} min`);
    showTemporaryPopup();
  };

  const showTemporaryPopup = () => {
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 4000);
  };

  const attendanceChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Hours Worked",
        data: attendanceLogs.map((log) => {
          const hours =
            (new Date(log.clockOut) - new Date(log.clockIn)) / 3600000 -
            log.breakTime / 60;
          return hours.toFixed(2);
        }),
        backgroundColor: "#4ade80",
      },
    ],
  };

  const pieChartData = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        label: "Attendance",
        data: [attendanceLogs.length, 7 - attendanceLogs.length],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  };

  return (
    <div className="attendance-dashboard">
      {/* Popup */}
      {showPopup && <div className="popup">{popupMessage}</div>}

      {/* Header */}
      <div className="dashboard-header">
        <h1>📊 Attendance Dashboard</h1>
        <p>Track your attendance, breaks, and performance</p>
      </div>

      {/* Clock Controls */}
      <div className="clock-controls">
        {!isClockedIn ? (
          <button className="clock-btn clock-in" onClick={handleClockIn}>
            Clock In
          </button>
        ) : (
          <button className="clock-btn clock-out" onClick={handleClockOut}>
            Clock Out
          </button>
        )}
        <button className="break-btn" onClick={handleBreak}>
          Break (+10min)
        </button>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card">
          <h3>Total Hours</h3>
          <p>
            {attendanceLogs
              .reduce(
                (sum, log) =>
                  sum +
                  (new Date(log.clockOut) - new Date(log.clockIn)) / 3600000 -
                  log.breakTime / 60,
                0
              )
              .toFixed(2)}{" "}
            hrs
          </p>
        </div>
        <div className="card">
          <h3>Break Time</h3>
          <p>{breakTime} mins</p>
        </div>
        <div className="card">
          <h3>Attendance Days</h3>
          <p>{attendanceLogs.length}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <div className="chart-container">
          <h3>Weekly Attendance</h3>
          <Bar data={attendanceChartData} options={{ responsive: true }} />
        </div>
        <div className="chart-container pie-chart">
          <h3>Attendance Summary</h3>
          <Pie data={pieChartData} options={{ responsive: true }} />
        </div>
      </div>

      {/* Attendance History */}
      <div className="attendance-history">
        <h3>Attendance History</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Break Time</th>
              <th>Total Hours</th>
            </tr>
          </thead>
          <tbody>
            {attendanceLogs.map((log, idx) => (
              <tr key={idx}>
                <td>{new Date(log.clockIn).toLocaleDateString()}</td>
                <td>{new Date(log.clockIn).toLocaleTimeString()}</td>
                <td>{new Date(log.clockOut).toLocaleTimeString()}</td>
                <td>{log.breakTime} mins</td>
                <td>
                  {(
                    (new Date(log.clockOut) - new Date(log.clockIn)) / 3600000 -
                    log.breakTime / 60
                  ).toFixed(2)}{" "}
                  hrs
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceDashboard;

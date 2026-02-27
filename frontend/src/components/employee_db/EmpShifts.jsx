import React, { useState, useEffect } from "react";
import axios from "axios";
import "./EmpShifts.css";
import { Calendar, Clock, AlertCircle } from "lucide-react";

const EmpShifts = () => {
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [shiftStats, setShiftStats] = useState({
    totalHours: 0,
    nightShifts: 0,
    weekendShifts: 0,
    upcomingShifts: 0,
  });
  const empId = localStorage.getItem("userId");

  useEffect(() => {
    fetchEmployeeShifts();
  }, [selectedMonth]);

  const fetchEmployeeShifts = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/employee/shifts/${empId}`
      );
      const shiftData = response.data;
      setShifts(shiftData);
      calculateStats(shiftData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching shifts:", error);
      setLoading(false);
    }
  };

  const calculateStats = (shiftData) => {
    const now = new Date();
    let totalHours = 0;
    let nightShifts = 0;
    let weekendShifts = 0;
    let upcomingShifts = 0;

    shiftData.forEach((shift) => {
      // Calculate total hours
      const start = new Date(`${shift.date} ${shift.startTime}`);
      const end = new Date(`${shift.date} ${shift.endTime}`);
      const hours = (end - start) / (1000 * 60 * 60);
      totalHours += hours;

      // Count night shifts
      if (shift.shiftType === "Night") nightShifts++;

      // Count weekend shifts
      const day = new Date(shift.date).getDay();
      if (day === 0 || day === 6) weekendShifts++;

      // Count upcoming shifts
      if (new Date(shift.date) > now) upcomingShifts++;
    });

    setShiftStats({ totalHours, nightShifts, weekendShifts, upcomingShifts });
  };

  const handleMonthChange = (event) => {
    const newDate = new Date(event.target.value + "-01");
    setSelectedMonth(newDate);
  };

  return (
    <div className="emp-shifts-container">
      <div className="shifts-main-content">
        <h1 className="shifts-title">My Shift Schedule</h1>

        {/* Stats Cards */}
        <div className="shift-stats-container">
          <div className="stat-card">
            <Clock className="stat-icon" />
            <div className="stat-info">
              <h3>Total Hours</h3>
              <p>{shiftStats.totalHours.toFixed(1)}h</p>
            </div>
          </div>
          <div className="stat-card">
            <Calendar className="stat-icon" />
            <div className="stat-info">
              <h3>Weekend Shifts</h3>
              <p>{shiftStats.weekendShifts}</p>
            </div>
          </div>
          <div className="stat-card">
            <AlertCircle className="stat-icon" />
            <div className="stat-info">
              <h3>Night Shifts</h3>
              <p>{shiftStats.nightShifts}</p>
            </div>
          </div>
          <div className="stat-card">
            <Clock className="stat-icon" />
            <div className="stat-info">
              <h3>Upcoming</h3>
              <p>{shiftStats.upcomingShifts}</p>
            </div>
          </div>
        </div>

        {/* Month Selector and Table */}
        <div className="shifts-filter">
          <input
            type="month"
            value={selectedMonth.toISOString().slice(0, 7)}
            onChange={handleMonthChange}
            className="month-selector"
          />
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="shifts-table-container">
            <table className="shifts-table">
              <thead>
                <tr>
                  <th>Shift Date</th>
                  <th>Start Time</th>
                  <th>End Time</th>
                  <th>Shift Type</th>
                  <th>Status</th>
                  <th>Break Time</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {shifts.map((shift, index) => (
                  <tr
                    key={index}
                    className={
                      new Date(shift.date) < new Date() ? "past-shift" : ""
                    }
                  >
                    <td>{new Date(shift.date).toLocaleDateString()}</td>
                    <td>{shift.startTime}</td>
                    <td>{shift.endTime}</td>
                    <td>
                      <span
                        className={`shift-type ${(
                          shift.shiftType || ""
                        ).toLowerCase()}`}
                      >
                        {shift.shiftType}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status-badge ${(
                          shift.status || ""
                        ).toLowerCase()}`}
                      >
                        {shift.status}
                      </span>
                    </td>
                    <td>{shift.breakTime || "1 hour"}</td>
                    <td>{shift.notes || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="shifts-legend">
          <h3>Shift Types:</h3>
          <div className="legend-items">
            <div className="legend-item">
              <span className="dot morning"></span>
              <span>Morning Shift (6:00 AM - 2:00 PM)</span>
            </div>
            <div className="legend-item">
              <span className="dot afternoon"></span>
              <span>Afternoon Shift (2:00 PM - 10:00 PM)</span>
            </div>
            <div className="legend-item">
              <span className="dot night"></span>
              <span>Night Shift (10:00 PM - 6:00 AM)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpShifts;

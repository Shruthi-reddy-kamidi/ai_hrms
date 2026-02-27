import { useEffect, useState } from "react";
import {
  Calendar,
  Bell,
  Users,
  Briefcase,
  ClipboardList,
  BarChart3,
  Coffee,
  Clock,
  CheckCircle,
} from "lucide-react";
import "./EmployeeDashboard.css";

export default function EmployeeDashboard() {
  const [user, setUser] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("current_user"));
    setUser(userData);
  }, []);

  const upcomingMeetings = [
    {
      title: "Sprint Planning",
      date: "2025-10-31",
      time: "10:00 AM",
      location: "Conference Room 2B",
    },
    {
      title: "Client Review - Project Zenith",
      date: "2025-11-02",
      time: "3:00 PM",
      location: "Zoom Call",
    },
    {
      title: "Team Sync",
      date: "2025-11-05",
      time: "11:30 AM",
      location: "Google Meet",
    },
  ];

  const upcomingHolidays = [
    { name: "Diwali", date: "Nov 1, 2025" },
    { name: "Christmas", date: "Dec 25, 2025" },
  ];

  const projectUpdates = [
    { title: "HR Portal Revamp", progress: "75%", status: "On Track" },
    { title: "Payroll Automation", progress: "52%", status: "In Progress" },
    { title: "Employee App Launch", progress: "88%", status: "Final Testing" },
  ];

  const notifications = [
    {
      title: "Policy Update",
      message: "Annual leave policy revised for FY 2025–26.",
      type: "info",
    },
    {
      title: "Reminder",
      message: "Submit performance self-review by Oct 31.",
      type: "alert",
    },
  ];

  const performanceSummary = {
    rating: "4.5 / 5",
    attendance: "98%",
    completedTasks: 42,
  };

  // Generate days for calendar
  const generateCalendarDays = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let d = 1; d <= lastDate; d++) {
      days.push(new Date(year, month, d));
    }
    return days;
  };

  const calendarDays = generateCalendarDays(currentDate);
  const meetingDates = upcomingMeetings.map((m) => new Date(m.date).getDate());

  return (
    <div className="empdash-wrapper">
      <header className="empdash-header">
        <h1 className="empdash-title">
          Welcome back, {user?.name || "Employee"}
        </h1>
        <p className="empdash-date">{new Date().toLocaleDateString()}</p>
      </header>

      {/* Summary Cards */}
      <section className="empdash-cards-grid">
        <div className="empdash-card highlight">
          <CheckCircle className="empdash-icon primary" />
          <div>
            <h3>Performance</h3>
            <p>{performanceSummary.rating} Rating</p>
          </div>
        </div>
        <div className="empdash-card">
          <Clock className="empdash-icon green" />
          <div>
            <h3>Attendance</h3>
            <p>{performanceSummary.attendance}</p>
          </div>
        </div>
        <div className="empdash-card">
          <ClipboardList className="empdash-icon blue" />
          <div>
            <h3>Completed Tasks</h3>
            <p>{performanceSummary.completedTasks}</p>
          </div>
        </div>
        <div className="empdash-card">
          <Bell className="empdash-icon accent" />
          <div>
            <h3>New Notifications</h3>
            <p>{notifications.length} Alerts</p>
          </div>
        </div>
      </section>

      {/* Grid Layout */}
      <div className="empdash-grid-sections">
        {/* Upcoming Meetings */}
        <div className="empdash-section">
          <h2 className="empdash-subtitle">
            <Calendar size={18} /> Upcoming Meetings
          </h2>
          <ul className="empdash-list">
            {upcomingMeetings.map((meeting, index) => (
              <li key={index} className="empdash-meeting-card">
                <div className="empdash-meeting-left">
                  <h4>{meeting.title}</h4>
                  <p>{meeting.location}</p>
                </div>
                <div className="empdash-meeting-right">
                  <span>
                    {new Date(meeting.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span className="empdash-time">{meeting.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Notifications + Calendar */}
        <div className="empdash-section">
          <h2 className="empdash-subtitle">
            <Bell size={18} /> Notifications
          </h2>
          {notifications.map((note, index) => (
            <div
              key={index}
              className={`empdash-note-card ${
                note.type === "alert" ? "alert" : "info"
              }`}
            >
              <h4>{note.title}</h4>
              <p>{note.message}</p>
            </div>
          ))}

          <div className="empdash-calendar-widget">
            <h3 className="calendar-title">Calendar</h3>
            <div className="calendar-header">
              <button
                onClick={() =>
                  setCurrentDate(
                    new Date(
                      currentDate.getFullYear(),
                      currentDate.getMonth() - 1,
                      1
                    )
                  )
                }
              >
                ◀
              </button>
              <span>
                {currentDate.toLocaleString("default", {
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <button
                onClick={() =>
                  setCurrentDate(
                    new Date(
                      currentDate.getFullYear(),
                      currentDate.getMonth() + 1,
                      1
                    )
                  )
                }
              >
                ▶
              </button>
            </div>
            <div className="calendar-grid">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <div key={i} className="calendar-day-header">
                  {d}
                </div>
              ))}
              {calendarDays.map((day, i) => (
                <div
                  key={i}
                  className={`calendar-day ${!day ? "empty" : ""} ${
                    day &&
                    meetingDates.includes(day.getDate()) &&
                    day.getMonth() === currentDate.getMonth()
                      ? "highlight-day"
                      : ""
                  }`}
                >
                  {day ? day.getDate() : ""}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects */}
        <div className="empdash-section">
          <h2 className="empdash-subtitle">
            <Briefcase size={18} /> Project Updates
          </h2>
          {projectUpdates.map((proj, index) => (
            <div key={index} className="empdash-project-card">
              <div className="empdash-project-top">
                <h4>{proj.title}</h4>
                <span
                  className={`empdash-status ${
                    proj.status === "On Track" ? "success" : "pending"
                  }`}
                >
                  {proj.status}
                </span>
              </div>
              <div className="empdash-progress-bar">
                <div
                  className="empdash-progress-fill"
                  style={{ width: proj.progress }}
                ></div>
              </div>
              <p className="empdash-progress-text">Progress: {proj.progress}</p>
            </div>
          ))}
        </div>

        {/* Holidays */}
        <div className="empdash-section">
          <h2 className="empdash-subtitle">
            <Users size={18} /> Upcoming Holidays
          </h2>
          <ul className="empdash-list">
            {upcomingHolidays.map((holiday, index) => (
              <li key={index} className="empdash-list-item">
                <span>{holiday.name}</span>
                <span className="empdash-date-text">{holiday.date}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Coffee Corner */}
        <div className="empdash-section">
          <h2 className="empdash-subtitle">
            <Coffee size={18} /> Coffee Corner ☕
          </h2>
          <p className="empdash-fun-text">
            “Start your day with positive energy and fresh ideas! Don’t forget
            to grab your favorite brew.”
          </p>
          <img
            src="https://cdn.pixabay.com/photo/2015/06/24/15/45/coffee-820659_1280.jpg"
            alt="Coffee"
            className="empdash-coffee-img"
          />
        </div>
      </div>
    </div>
  );
}

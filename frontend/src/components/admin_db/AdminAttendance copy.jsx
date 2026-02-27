import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  ClockIcon,
  UserX,
  UserCheck,
  XCircle,
  CalendarDays,
  Search,
  Eye,
  FileDown,
  FileText,
  CheckCircle,
} from "lucide-react";
import "../admin_db/AdminAttendance.css";

export default function SuperadminAttendance() {
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  const employees = [
    {
      id: 1,
      name: "Anthony Lewis",
      team: "UI/UX Team",
      status: "Present",
      checkIn: "09:00 AM",
      checkOut: "06:45 PM",
      break: "30 Min",
      late: "32 Min",
      hours: "8.85 Hrs",
      avatar: "/avatars/avatar1.png",
      leaves: "1 (This Month)",
      pendingProjects: ["Mobile App Redesign", "UI Prototype", "UX Testing"],
      workReport: "90% tasks completed on time",
      weeklyStatus: "5 Present, 0 Absent",
      monthlyStatus: "21 Present, 1 Leave",
      performance: 80,
    },
    {
      id: 2,
      name: "Brian Villalobos",
      team: "Development",
      status: "Present",
      checkIn: "09:00 AM",
      checkOut: "06:12 PM",
      break: "20 Min",
      late: "20 Min",
      hours: "7.54 Hrs",
      avatar: "/avatars/avatar2.png",
      leaves: "0",
      pendingProjects: ["API Integration", "Bug Fixes", "Code Review"],
      workReport: "80% tasks on track",
      weeklyStatus: "4 Present, 1 Remote",
      monthlyStatus: "19 Present, 2 Remote, 1 Leave",
      performance: 65,
    },
    {
      id: 3,
      name: "Harvey Smith",
      team: "HR",
      status: "Present",
      checkIn: "09:00 AM",
      checkOut: "06:13 PM",
      break: "50 Min",
      late: "23 Min",
      hours: "8.46 Hrs",
      avatar: "/avatars/avatar3.png",
      leaves: "2 (This Month)",
      pendingProjects: ["Recruitment Drive", "Employee Engagement Survey"],
      workReport: "95% tasks finished",
      weeklyStatus: "5 Present",
      monthlyStatus: "20 Present, 2 Leave",
      performance: 95,
    },
    {
      id: 10,
      name: "Lori Broadus",
      team: "Finance",
      status: "Absent",
      checkIn: "-",
      checkOut: "-",
      break: "-",
      late: "-",
      hours: "0.00 Hrs",
      avatar: "/avatars/avatar10.png",
      leaves: "5 (This Month)",
      pendingProjects: ["Quarterly Budget Report"],
      workReport: "Pending due to absence",
      weeklyStatus: "2 Present, 3 Absent",
      monthlyStatus: "15 Present, 5 Leave, 2 Absent",
      performance: 30,
    },
  ];

  const filteredEmployees = employees
    .filter((emp) => emp.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((emp) => !department || emp.team === department)
    .filter((emp) => !status || emp.status === status);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredEmployees.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(currentRows.map((emp) => emp.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleRowSelect = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  return (
    <div className="attendance-container">
      {/* Header */}
      <div className="header-row">
        <div className="header-title-buttons">
          <h2>Attendance Admin</h2>
          <div className="header-actions">
            <button className="icon-btn" title="Export">
              <FileDown size={18} />
            </button>
            <button className="icon-btn" title="Report">
              <FileText size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="summary-cards">
        <div className="card green">
          <CheckCircle size={20} /> Present <span>250</span>
        </div>
        <div className="card blue">
          <ClockIcon size={20} /> Late Login <span>45</span>
        </div>
        <div className="card red">
          <UserX size={20} /> Uninformed <span>15</span>
        </div>
        <div className="card orange">
          <UserCheck size={20} /> Permission <span>03</span>
        </div>
        <div className="card red">
          <XCircle size={20} /> Absent <span>12</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <div className="filter-item">
          <CalendarDays size={18} />
          <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
          <span>to</span>
          <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
        </div>
        <div className="filter-item">
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">Department</option>
            <option>Finance</option>
            <option>Application Development</option>
            <option>IT Management</option>
          </select>
        </div>
        <div className="filter-item">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Select Status</option>
            <option>Present</option>
            <option>Absent</option>
          </select>
        </div>
        <div className="filter-item">
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>Sort By</option>
            <option>Recently Added</option>
            <option>Ascending</option>
            <option>Descending</option>
            <option>Last Month</option>
            <option>Last 7 Days</option>
          </select>
        </div>
        <div className="filter-item search-box">
          <Search size={16} />
          <input type="text" placeholder="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {/* Table */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selectedRows.length === currentRows.length && currentRows.length > 0}
                onChange={handleSelectAll}
              />
            </th>
            <th>Employee</th>
            <th>Status</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Break</th>
            <th>Late</th>
            <th>Production Hours</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {currentRows.map((emp) => (
            <tr key={emp.id} className={emp.status === "Present" ? "present-row" : "absent-row"}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(emp.id)}
                  onChange={() => handleRowSelect(emp.id)}
                />
              </td>
              <td>
                <div className="employee-info">
                  <img src={emp.avatar} alt="avatar" className="avatar-img" />
                  <div>
                    <p className="emp-name">{emp.name}</p>
                    <span className="emp-team">{emp.team}</span>
                  </div>
                </div>
              </td>
              <td>
                <span className={`status-badge ${emp.status === "Present" ? "present" : "absent"}`}>
                  {emp.status === "Present" ? <CheckCircle color="green" /> : <XCircle color="red" />} {emp.status}
                </span>
              </td>
              <td>{emp.checkIn}</td>
              <td>{emp.checkOut}</td>
              <td>{emp.break}</td>
              <td>{emp.late}</td>
              <td className={`production-hours ${emp.status === "Present" ? "present" : "absent"}`}>
                {emp.status === "Present" ? <CheckCircle color="#2e7d32" size={14} /> : <XCircle color="#c62828" size={14} />} {emp.hours}
              </td>
              <td>
                <button className="view-btn" onClick={() => { setSelectedEmployee(emp); setShowModal(true); }}>
                  <Eye size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="table-footer">
        <div className="rows-dropdown">
          Row Per Page:
          <select value={rowsPerPage} onChange={(e) => setRowsPerPage(Number(e.target.value))}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </div>
        <div className="pagination">
          Showing {indexOfFirstRow + 1} - {Math.min(indexOfLastRow, filteredEmployees.length)} of {filteredEmployees.length} &nbsp;
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Prev</button> &nbsp;
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedEmployee && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>×</button>

            <div className="modal-header">
              <img src={selectedEmployee.avatar} alt="avatar" className="modal-avatar" />
              <div>
                <h2>{selectedEmployee.name}</h2>
                <p>{selectedEmployee.team}</p>
                <span className={`status-chip ${selectedEmployee.status === "Present" ? "present" : "absent"}`}>
                  {selectedEmployee.status}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="info-grid">
                <p><strong>Check In:</strong> {selectedEmployee.checkIn}</p>
                <p><strong>Check Out:</strong> {selectedEmployee.checkOut}</p>
                <p><strong>Break:</strong> {selectedEmployee.break}</p>
                <p><strong>Late:</strong> {selectedEmployee.late}</p>
                <p><strong>Total Hours:</strong> {selectedEmployee.hours}</p>
                <p><strong>Leaves:</strong> {selectedEmployee.leaves}</p>
                <p><strong>Pending Projects:</strong></p>
                <div className="tags-container">
                  {selectedEmployee.pendingProjects.map((project, index) => (
                    <span key={index} className="tag">{project}</span>
                  ))}
                </div>
                <p><strong>Work Report:</strong> {selectedEmployee.workReport}</p>
                <p><strong>Weekly Status:</strong> {selectedEmployee.weeklyStatus}</p>
                <p><strong>Monthly Status:</strong> {selectedEmployee.monthlyStatus}</p>
              </div>

              <div className="performance-section">
                <h4>Performance</h4>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: `${selectedEmployee.performance}%` }}></div>
                </div>
                <span>{selectedEmployee.performance}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
  
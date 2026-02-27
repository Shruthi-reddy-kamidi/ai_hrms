import { useState, useEffect } from "react";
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
import adminCRUD from "../../services/adminCRUD";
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
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentCount: 0,
    absentCount: 0,
    lateCount: 0,
    permissionCount: 0
  });

  // Fetch attendance data on component mount
  useEffect(() => {
    fetchAttendanceData();
  }, []);

  const fetchAttendanceData = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching clock in/out data...');
      const data = await adminCRUD.getClockInOut();
      console.log('Clock in/out data received:', data);
      setAttendanceRecords(data || []);
      
      // Calculate statistics
      const presentCount = data.filter(record => record.clock_out).length;
      const absentCount = data.filter(record => !record.clock_in && !record.clock_out).length;
      const lateCount = 0; // Can be calculated based on clock_in time vs expected start time
      const permissionCount = 0; // Would need additional data structure
      
      setStats({
        totalEmployees: data.length,
        presentCount,
        absentCount,
        lateCount,
        permissionCount
      });
    } catch (err) {
      console.error('Error fetching attendance:', err);
      setError('Failed to load attendance data');
      setAttendanceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // Transform attendance records to display format
  const employees = attendanceRecords.map(record => ({
    id: record.id,
    name: record.emp_name || `Employee ${record.emp_id}`,
    team: "Department",
    status: record.clock_out ? "Present" : (record.clock_in ? "Clocked In" : "Absent"),
    checkIn: record.clock_in ? new Date(record.clock_in).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : "-",
    checkOut: record.clock_out ? new Date(record.clock_out).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : "-",
    break: "30 Min",
    late: "0 Min", 
    hours: `${record.total_hours || 0} Hrs`,
    avatar: "/avatars/default.png",
    date: record.date ? new Date(record.date).toLocaleDateString() : '-',
    employeeId: record.emp_id
  }));

  const filteredEmployees = employees
    .filter((emp) => emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || emp.employeeId?.toLowerCase().includes(searchTerm.toLowerCase()))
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
          <CheckCircle size={20} /> Present <span>{stats.presentCount}</span>
        </div>
        <div className="card blue">
          <ClockIcon size={20} /> Late Login <span>{stats.lateCount}</span>
        </div>
        <div className="card red">
          <UserX size={20} /> Uninformed <span>0</span>
        </div>
        <div className="card orange">
          <UserCheck size={20} /> Permission <span>{stats.permissionCount}</span>
        </div>
        <div className="card red">
          <XCircle size={20} /> Absent <span>{stats.absentCount}</span>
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

      {/* Loading and Error States */}
      {loading && <div className="loading-message">Loading attendance data...</div>}
      {error && <div className="error-message">{error}</div>}
      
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
            <th>Employee ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Total Hours</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {!loading && currentRows.length === 0 && (
            <tr>
              <td colSpan="8" style={{textAlign: 'center', padding: '20px'}}>
                No attendance records found
              </td>
            </tr>
          )}
          {currentRows.map((emp) => (
            <tr key={emp.id} className={emp.status === "Present" ? "present-row" : "absent-row"}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(emp.id)}
                  onChange={() => handleRowSelect(emp.id)}
                />
              </td>
              <td>{emp.employeeId}</td>
              <td>{emp.date}</td>
              <td>
                <span className={`status-badge ${emp.status === "Present" ? "present" : "absent"}`}>
                  {emp.status === "Present" ? <CheckCircle color="green" /> : <XCircle color="red" />} {emp.status}
                </span>
              </td>
              <td>{emp.checkIn}</td>
              <td>{emp.checkOut}</td>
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
                <p><strong>Employee ID:</strong> {selectedEmployee.employeeId}</p>
                <p><strong>Date:</strong> {selectedEmployee.date}</p>
                <p><strong>Status:</strong> {selectedEmployee.status}</p>
              </div>


            </div>
          </div>
        </div>
      )}
    </div>
  );
}
  
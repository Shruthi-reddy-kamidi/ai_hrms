import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import superAdminCRUD from "../../services/superAdminCRUD";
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
import "./SuperadminAttendance.css";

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
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentCount: 0,
    absentCount: 0,
    lateCount: 0,
    permissionCount: 0
  });

  // Fetch attendance data from database
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      console.log('Fetching attendance data from database...');
      const data = await superAdminCRUD.getAttendance();
      console.log('Raw attendance data from API:', data);
      
      if (!data || data.length === 0) {
        console.log('No attendance data found in database');
        setEmployees([]);
        setStats({
          totalEmployees: 0,
          presentCount: 0,
          absentCount: 0,
          lateCount: 0,
          permissionCount: 0
        });
        setLoading(false);
        return;
      }
      
      // Transform data to match component expectations
      const transformedData = data.map((record, index) => {
        console.log(`Processing record ${index + 1}:`, record);
        return {
          id: record.id || index,
          employeeId: record.employeeId,
          employeeName: record.employeeName || `Employee ${record.employeeId}`,
          attendanceDate: record.attendanceDate,
          status: record.status || 'Absent',
          checkInTime: record.checkInTime || '-',
          checkOutTime: record.checkOutTime || '-',
          totalHours: record.totalHours || 0,
          breakTime: '30 min',
          lateTime: '0 min'
        };
      });
      
      console.log('Transformed data:', transformedData);
      
      // Calculate statistics
      const presentCount = transformedData.filter(emp => emp.status === 'Present').length;
      const absentCount = transformedData.filter(emp => emp.status === 'Absent').length;
      const lateCount = transformedData.filter(emp => emp.status === 'Late').length;
      const halfDayCount = transformedData.filter(emp => emp.status === 'Half Day').length;
      const remoteCount = transformedData.filter(emp => emp.status === 'Remote').length;
      const permissionCount = 0;
      
      setStats({
        totalEmployees: transformedData.length,
        presentCount,
        absentCount,
        lateCount,
        permissionCount
      });
      
      setEmployees(transformedData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching attendance data:", error);
      console.error("Error details:", error.message);
      setEmployees([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const filteredEmployees = employees
    .filter((emp) => {
      const id = emp.employeeId || "";
      const name = emp.employeeName || "";
      return id.toLowerCase().includes(searchTerm.toLowerCase()) || 
             name.toLowerCase().includes(searchTerm.toLowerCase());
    })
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
              <FileDown size={16} />
            </button>
            <button className="icon-btn" title="Report">
              <FileText size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="summary-cards">
        <div className="card green">
          <CheckCircle size={18} /> Present <span>{stats.presentCount}</span>
        </div>
        <div className="card blue">
          <ClockIcon size={18} /> Late <span>{stats.lateCount}</span>
        </div>
        <div className="card red">
          <UserX size={18} /> Uninformed <span>0</span>
        </div>
        <div className="card orange">
          <UserCheck size={18} /> Permission <span>{stats.permissionCount}</span>
        </div>
        <div className="card red">
          <XCircle size={18} /> Absent <span>{stats.absentCount}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <div className="filter-item">
          <CalendarDays size={16} />
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
          />
          <span>to</span>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
          />
        </div>
        <div className="filter-item">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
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
          <Search size={14} />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>



      {/* Table */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={
                  selectedRows.length === currentRows.length &&
                  currentRows.length > 0
                }
                onChange={handleSelectAll}
              />
            </th>
            <th>Employee</th>
            <th>Status</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Break</th>
            <th>Late</th>
            <th>Hours</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan="9" style={{textAlign: 'center', padding: '20px'}}>
                Loading...
              </td>
            </tr>
          )}
          {!loading && currentRows.length === 0 && (
            <tr>
              <td colSpan="9" style={{textAlign: 'center', padding: '20px'}}>
                No records found
              </td>
            </tr>
          )}
          {currentRows.map((emp) => (
            <tr
              key={emp.id}
              className={
                emp.status === "Present" ? "present-row" : "absent-row"
              }
            >
              <td>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(emp.id)}
                  onChange={() => handleRowSelect(emp.id)}
                />
              </td>
              <td>
                <div className="employee-info">
                  <div>
                    <p className="emp-name">{emp.employeeName || emp.employeeId || '-'}</p>
                    <span className="emp-team">{emp.employeeId || '-'}</span>
                  </div>
                </div>
              </td>
              <td>
                <span
                  className={`status-badge ${
                    emp.status === "Present" ? "present" : "absent"
                  }`}
                >
                  {emp.status === "Present" ? (
                    <CheckCircle color="green" size={14} />
                  ) : (
                    <XCircle color="red" size={14} />
                  )}{" "}
                  {emp.status || "Unknown"}
                </span>
              </td>
              <td>{emp.checkInTime}</td>
              <td>{emp.checkOutTime}</td>
              <td>{emp.breakTime || '30 min'}</td>
              <td>{emp.lateTime || '0 min'}</td>
              <td>{emp.totalHours ? `${emp.totalHours} hrs` : '0 hrs'}</td>
              <td>
                <button
                  className="view-btn"
                  onClick={() => {
                    setSelectedEmployee(emp);
                    setShowModal(true);
                  }}
                >
                  <Eye size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="table-footer">
        <div className="rows-dropdown">
          Rows:
          <select
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </div>
        <div className="pagination">
          Showing {indexOfFirstRow + 1} -{" "}
          {Math.min(indexOfLastRow, filteredEmployees.length)} of{" "}
          {filteredEmployees.length}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Prev
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedEmployee && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              ×
            </button>
            <div className="modal-header">
              <div>
                <h2>{selectedEmployee.emp_name || selectedEmployee.emp_id}</h2>
                <p>{selectedEmployee.team}</p>
                <span className={`status-chip ${selectedEmployee.status === "Present" ? "present" : "absent"}`}>
                  {selectedEmployee.status}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="info-grid">
                <p><strong>Date:</strong> {selectedEmployee.date ? new Date(selectedEmployee.date).toLocaleDateString() : '-'}</p>
                <p><strong>Check In:</strong> {selectedEmployee.checkInTime || '-'}</p>
                <p><strong>Check Out:</strong> {selectedEmployee.checkOutTime || '-'}</p>
                <p><strong>Break Time:</strong> {selectedEmployee.breakTime || '-'} mins</p>
                <p><strong>Late Time:</strong> {selectedEmployee.lateTime || '-'} mins</p>
                <p><strong>Total Hours:</strong> {selectedEmployee.totalHours ? `${selectedEmployee.totalHours} hrs` : '-'}</p>
                <p><strong>Leaves This Month:</strong> {selectedEmployee.leavesThisMonth || '0'}</p>
                <p><strong>Pending Projects:</strong> {selectedEmployee.pendingProjects || '-'}</p>
                <p><strong>Work Report:</strong> {selectedEmployee.workReport || '-'}</p>
                <p><strong>Weekly Status:</strong> {selectedEmployee.weeklyStatus || '-'}</p>
                <p><strong>Monthly Status:</strong> {selectedEmployee.monthlyStatus || '-'}</p>
              </div>

              <div className="performance-section">
                <h4>Performance</h4>
                <div className="performance-bar">
                  <div
                    className="performance-fill"
                    style={{ width: `${selectedEmployee.performance || 0}%` }}
                  ></div>
                </div>
                <span>{selectedEmployee.performance || 0}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

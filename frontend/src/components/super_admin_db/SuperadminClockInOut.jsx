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

export default function SuperadminClockInOut() {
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

  // Fetch clockinout data from database
  const fetchClockInOut = async () => {
    try {
      setLoading(true);
      const data = await superAdminCRUD.getClockInOut();
      console.log('Fetched clockinout data:', data);
      
      if (!data || data.length === 0) {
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
      const transformedData = data.map((record, index) => ({
        id: record.id || index,
        employeeId: record.emp_id,
        employeeName: record.emp_name || `Employee ${record.emp_id}`,
        attendanceDate: record.date,
        status: record.clock_out ? 'Present' : (record.clock_in ? 'Clocked In' : 'Absent'),
        checkInTime: record.clock_in ? new Date(record.clock_in).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '-',
        checkOutTime: record.clock_out ? new Date(record.clock_out).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '-',
        totalHours: record.total_hours || 0,
        breakTime: '30 min',
        lateTime: '0 min'
      }));
      
      // Calculate statistics
      const presentCount = transformedData.filter(emp => emp.status === 'Present').length;
      const absentCount = transformedData.filter(emp => emp.status === 'Absent').length;
      const lateCount = transformedData.filter(emp => emp.status === 'Late').length;
      const permissionCount = transformedData.filter(emp => emp.status === 'Permission').length;
      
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
      console.error("Error fetching clockinout data:", error);
      setEmployees([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClockInOut();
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
          <h2>Clock In/Out Management</h2>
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

      {/* Debug Info */}
      <div style={{ background: '#f0f0f0', padding: '10px', margin: '10px 0', fontSize: '12px' }}>
        <strong>Debug Info:</strong><br/>
        Total Records: {employees.length}<br/>
        Loading: {loading.toString()}<br/>
        API Response: {JSON.stringify(employees.slice(0, 2), null, 2)}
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
            <th>S.No</th>
            <th>Emp ID</th>
            <th>Emp Name</th>
            <th>Date</th>
            <th>Clock In</th>
            <th>Clock Out</th>
            <th>Total Hours</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan="10" style={{textAlign: 'center', padding: '20px'}}>
                Loading clock in/out data...
              </td>
            </tr>
          )}
          {!loading && currentRows.length === 0 && (
            <tr>
              <td colSpan="10" style={{textAlign: 'center', padding: '20px'}}>
                No clock in/out records found
              </td>
            </tr>
          )}
          {currentRows.map((emp, index) => (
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
              <td>{indexOfFirstRow + index + 1}</td>
              <td>{emp.employeeId}</td>
              <td>{emp.employeeName}</td>
              <td>{emp.attendanceDate ? new Date(emp.attendanceDate).toLocaleDateString() : '-'}</td>
              <td>{emp.checkInTime}</td>
              <td>{emp.checkOutTime}</td>
              <td>{emp.totalHours ? `${emp.totalHours} hrs` : '0 hrs'}</td>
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
                <h2>{selectedEmployee.employeeName}</h2>
                <p>{selectedEmployee.employeeId}</p>
                <span className={`status-chip ${selectedEmployee.status === "Present" ? "present" : "absent"}`}>
                  {selectedEmployee.status}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="info-grid">
                <p><strong>Date:</strong> {selectedEmployee.attendanceDate ? new Date(selectedEmployee.attendanceDate).toLocaleDateString() : '-'}</p>
                <p><strong>Clock In:</strong> {selectedEmployee.checkInTime}</p>
                <p><strong>Clock Out:</strong> {selectedEmployee.checkOutTime}</p>
                <p><strong>Total Hours:</strong> {selectedEmployee.totalHours ? `${selectedEmployee.totalHours} hrs` : '0 hrs'}</p>
                <p><strong>Status:</strong> {selectedEmployee.status}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
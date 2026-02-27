import { useState, useMemo, useEffect } from "react";
import CreateEmployee from "./CreateEmployee";
import EmployeeViewModal from "./EmployeeViewModal";
import DashboardCard from "./DashboardCard";
import superAdminCRUD from "../../services/superAdminCRUD";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Users, UserCheck, UserX } from "lucide-react";
import "./SuperAdminEmployeeList.css";
import { Colors } from "chart.js";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A28CF4",
  "#FF6B6B",
];
const EMPLOYEES_PER_PAGE = 10;

export default function SuperAdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEmployees = async () => {
    try {
      const response = await superAdminCRUD.getEmployees();
      console.log('Raw employee data:', response);
      const formattedEmployees = response.map((emp) => ({
        id: emp.id,
        name: emp.name,
        phone: emp.phone,
        email: emp.email,
        dob: emp.dob
          ? new Date(emp.dob).toISOString().split("T")[0]
          : "",
        address: emp.address,
        blood: emp.bloodGroup,
        jod: emp.joiningDate
          ? new Date(emp.joiningDate).toISOString().split("T")[0]
          : "",
        status: emp.status === 1 ? "Active" : "Inactive",
        emp_role: emp.role,
      })).sort((a, b) => (a.id || '').localeCompare(b.id || '')); // Sort by ID
      console.log('Formatted employees:', formattedEmployees);
      setEmployees(formattedEmployees);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("id");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [bloodGroupFilter, setBloodGroupFilter] = useState(null);
  const [hoveredBar, setHoveredBar] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const handleAddEmployee = () => {
    fetchEmployees(); // Refresh the employee list
    setShowCreateModal(false);
  };

  const filteredEmployees = employees.filter((emp) => {
    if (bloodGroupFilter && emp.blood !== bloodGroupFilter) return false;
    if (!search) return true;
    // defensive: ensure values are strings before calling toLowerCase
    const value =
      filterBy === "name"
        ? (emp.name || "").toString().toLowerCase()
        : (emp.id || "").toString().toLowerCase();
    return value.includes((search || "").toString().toLowerCase());
  });

  const totalPages = Math.ceil(filteredEmployees.length / EMPLOYEES_PER_PAGE);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * EMPLOYEES_PER_PAGE,
    currentPage * EMPLOYEES_PER_PAGE
  );

  const bloodGroupData = useMemo(() => {
    const counts = {};
    employees.forEach((emp) => {
      counts[emp.blood] = (counts[emp.blood] || 0) + 1;
    });
    return Object.keys(counts).map((key) => ({
      name: key,
      value: counts[key],
    }));
  }, [employees]);

  const toggleSelect = (empId) => {
    setSelectedEmployees((prev) =>
      prev.includes(empId)
        ? prev.filter((id) => id !== empId)
        : [...prev, empId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedEmployees.length === paginatedEmployees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(paginatedEmployees.map((emp) => emp.id));
    }
  };

  const exportToCSV = (rows) => {
    if (!rows || rows.length === 0) {
      alert("No data to export");
      return;
    }
    const header = [
      "Emp-ID",
      "Name",
      "Email",
      "Phone",
      "Status",
      "DOB",
      "JOD",
      "Blood Group",
      "Address",
    ];
    const csv = [header.join(",")]
      .concat(
        rows.map((r) =>
          [
            r.id,
            r.name,
            r.email,
            r.phone,
            r.status,
            r.dob,
            r.jod,
            r.blood,
            '"' + (r.address || "") + '"',
          ]
            .map((v) => (v === null || v === undefined ? "" : `${v}`))
            .join(",")
        )
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `employees_export_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-container">
      {/* Stats + Chart Section */}
      <div className="grid-2-cols">
        <div className="grid-3-cols">
          <DashboardCard
            title="Total Employees"
            value={employees.length}
            subtitle="Company-wide"
            icon={<Users />}
            iconBg="bg-blue-100"
          />
          <DashboardCard
            title="Active Employees"
            value={employees.filter((e) => e.status === "Active").length}
            subtitle="Currently working"
            icon={<UserCheck />}
            iconBg="bg-green-100"
          />
          <DashboardCard
            title="Inactive Employees"
            value={employees.filter((e) => e.status === "Inactive").length}
            subtitle="On leave / resigned"
            icon={<UserX />}
            iconBg="bg-red-100"
          />
        </div>

        <div className="chart-card">
          <div className="flex-between">
            <h3 className="text-lg font-semibold">Employees by Blood Group</h3>
            {bloodGroupFilter && (
              <button
                onClick={() => setBloodGroupFilter(null)}
                className="btn btn-gray"
              >
                Clear
              </button>
            )}
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={bloodGroupData}
              margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
            >
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f9f9f9",
                  borderRadius: "8px",
                }}
              />
              <Bar
                dataKey="value"
                onClick={(entry) => setBloodGroupFilter(entry.name)}
                onMouseEnter={(entry) => setHoveredBar(entry.name)}
                onMouseLeave={() => setHoveredBar(null)}
                cursor="pointer"
                animationDuration={600}
              >
                {bloodGroupData.map((entry, index) => {
                  const isHovered = hoveredBar === entry.name;
                  return (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      opacity={isHovered ? 0.7 : 1}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Employee Table Section */}
      <div className="table-container">
        <div className="table-header">
          <div className="table-header-left">
            <h2 className="text-xl font-semibold">Employee Management</h2>
            <div className="toolbar">
              <div className="toolbar-left">
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="input"
                >
                  <option value="id">Filter by Employee ID</option>
                  <option value="name">Filter by Employee Name</option>
                </select>

                <input
                  type="text"
                  placeholder="Search by name or ID..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="input search-input"
                  style={{ color: "black" }}
                />

                <button
                  onClick={() => {
                    setSearch(searchInput);
                    setCurrentPage(1);
                  }}
                  className="btn btn-gray"
                >
                  Search
                </button>
              </div>

              <div className="toolbar-right">
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn btn-blue"
                >
                  Create Employee
                </button>
                <button
                  onClick={() => exportToCSV(filteredEmployees)}
                  className="btn btn-export"
                  title="Export filtered employees to CSV"
                >
                  Export CSV
                </button>
                {selectedEmployees.length > 0 && (
                  <button
                    onClick={async () => {
                      if (
                        window.confirm(
                          `Are you sure you want to delete ${selectedEmployees.length} employee(s)?`
                        )
                      ) {
                        try {
                          await superAdminCRUD.deleteMultipleEmployees(selectedEmployees);
                          fetchEmployees();
                          setSelectedEmployees([]);
                          alert("Employees deleted successfully");
                        } catch (error) {
                          console.error("Delete error:", error);
                          alert("Failed to delete employees: " + (error?.response?.data?.error || error.message));
                        }
                      }
                    }}
                    className="btn btn-red"
                  >
                    Delete Selected ({selectedEmployees.length})
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th className="text-center">
                <input
                  type="checkbox"
                  checked={
                    selectedEmployees.length === paginatedEmployees.length &&
                    paginatedEmployees.length > 0
                  }
                  onChange={toggleSelectAll}
                />
              </th>
              <th>S.No</th>
              <th>Emp-ID</th>
              <th>Emp-Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>DOB</th>
              <th>Address</th>
              <th>Blood Group</th>
              <th>JOD</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="12" className="text-center py-4">
                  Loading employees...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="12" className="text-center py-4 text-red-500">
                  Error: {error}
                </td>
              </tr>
            ) : paginatedEmployees.length > 0 ? (
              paginatedEmployees.map((emp, index) => (
                <tr key={emp.id || `emp-${index}`}>
                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={selectedEmployees.includes(emp.id)}
                      onChange={() => toggleSelect(emp.id)}
                    />
                  </td>
                  <td>{(currentPage - 1) * EMPLOYEES_PER_PAGE + index + 1}</td>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.email}</td>
                  <td>{emp.dob}</td>
                  <td>{emp.address}</td>
                  <td>{emp.blood}</td>
                  <td>{emp.jod}</td>
                  <td>
                    <span
                      className={
                        emp.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="table-actions">
                    <button
                      onClick={() => {
                        setSelectedEmployee(emp);
                        setShowViewModal(true);
                      }}
                      className="btn btn-outline"
                    >
                      View
                    </button>
                    <button
                      onClick={() => {
                        console.log('Edit button clicked for employee:', emp);
                        setSelectedEmployee(emp);
                        setShowEditModal(true);
                      }}
                      className="btn btn-green"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="12" className="text-center py-4 text-gray-500">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Floating Pagination Arrows */}
        {totalPages > 1 && (
          <div className="pagination-container">
            <button
              className={`pagination-arrow ${
                currentPage === 1 ? "disabled" : ""
              }`}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              &larr;
            </button>
            <span className="pagination-info">
              {currentPage} / {totalPages}
            </span>
            <button
              className={`pagination-arrow ${
                currentPage === totalPages ? "disabled" : ""
              }`}
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
            >
              &rarr;
            </button>
          </div>
        )}
      </div>

      {showCreateModal && (
        <CreateEmployee
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleAddEmployee}
        />
      )}

      {showEditModal && selectedEmployee && (
        <CreateEmployee
          employee={selectedEmployee}
          onClose={() => {
            setShowEditModal(false);
            setSelectedEmployee(null);
          }}
          onSuccess={() => {
            fetchEmployees();
            setShowEditModal(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
}

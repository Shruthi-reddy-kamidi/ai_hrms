import React, { useState, useEffect } from "react";
import "./SuperAdminPayroll.css";
import superAdminCRUD from "../../services/superAdminCRUD";
import {
  FaTrash,
  FaFileInvoice,
  FaEdit,
  FaDownload,
  FaHistory,
  FaPlus,
  FaUsers,
  FaMoneyBillWave,
  FaChartLine,
} from "react-icons/fa";
import { jsPDF } from "jspdf";

export default function SuperAdminPayroll() {
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editIndex, setEditIndex] = useState(null);
  const [editSalary, setEditSalary] = useState(null);
  const [historyEmployee, setHistoryEmployee] = useState(null);

  // Fetch payroll data from database
  const fetchPayroll = async () => {
    try {
      setLoading(true);
      const data = await superAdminCRUD.getPayroll();
      console.log('Raw payroll data:', data);
      
      // Transform payroll data to include employee details
      const transformedData = data.map((payroll) => ({
        ...payroll,
        id: payroll.id,
        empId: payroll.employeeId,
        name: payroll.employeeName || 'N/A',
        email: payroll.employeeEmail || '-',
        phone: payroll.employeePhone || '-',
        designation: payroll.designation || '-',
        joiningDate: payroll.joiningDate || '-',
        salary: payroll.netSalary || 0,
        details: {
          basicSalary: payroll.basicSalary || 0,
          da: payroll.da || 0,
          hra: payroll.hra || 0,
          allowances: payroll.allowances || 0,
          otherEarnings: payroll.otherEarnings || 0,
          deductions: payroll.deductions || 0,
        }
      }));
      
      console.log('Transformed payroll data:', transformedData);
      setEmployees(transformedData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching payroll:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayroll();
  }, []);

  const calcEarnings = (d) => {
    if (!d) return 0;
    return Number(d.basicSalary || 0) +
           Number(d.da || 0) +
           Number(d.hra || 0) +
           Number(d.allowances || 0) +
           Number(d.otherEarnings || 0);
  };

  const calcNet = (d) => {
    if (!d) return 0;
    return calcEarnings(d) - Number(d.deductions || 0);
  };

  const openEditModal = (index) => {
    setEditIndex(index);
    setEditSalary(JSON.parse(JSON.stringify(employees[index])));
  };

  const closeEditModal = () => {
    setEditIndex(null);
    setEditSalary(null);
  };

  const saveEdit = async () => {
    if (editIndex === null) return;
    
    try {
      const employee = employees[editIndex];
      const payrollData = {
        basic_salary: Number(editSalary.basicSalary) || 0,
        da: Number(editSalary.da) || 0,
        hra: Number(editSalary.hra) || 0,
        allowances: Number(editSalary.allowances) || 0,
        other_earnings: Number(editSalary.otherEarnings) || 0,
        deductions: Number(editSalary.deductions) || 0
      };
      
      console.log('Updating payroll with data:', payrollData);
      
      // Save to database
      await superAdminCRUD.updatePayroll(employee.id, payrollData);
      
      // Refresh the payroll list
      await fetchPayroll();
      
      closeEditModal();
      alert('Payroll updated successfully!');
    } catch (error) {
      console.error('Error updating payroll:', error);
      alert('Failed to update payroll. Please try again.');
    }
  };

  const handleEditChange = (key, value) => {
    const numeric = value === "" ? "" : Number(value);
    setEditSalary((prev) => ({
      ...prev,
      [key]: numeric,
    }));
  };

  const handleDelete = async (id) => {
    const ok = window.confirm(
      "Delete this employee payroll? This action cannot be undone."
    );
    if (!ok) return;
    
    try {
      console.log('Deleting payroll with id:', id);
      
      // Delete from database
      await superAdminCRUD.deletePayroll(id);
      
      // Refresh the payroll list
      await fetchPayroll();
      
      alert('Payroll deleted successfully!');
    } catch (error) {
      console.error('Error deleting payroll:', error);
      alert('Failed to delete payroll. Please try again.');
    }
  };

  const openPayslip = (emp) => downloadPayslipPDF(emp, "Current");

  const openHistoryModal = (emp) => setHistoryEmployee(emp);
  const closeHistoryModal = () => setHistoryEmployee(null);

  const downloadPayslipPDF = (emp, monthLabel = "Current") => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const left = 40;
    let y = 60;
    doc.setFontSize(18);
    doc.text("Eversoft Technologies", left, y);
    y += 20;
    doc.setFontSize(11);
    doc.text(`${monthLabel} Payroll Payslip`, left, y);
    y += 20;
    doc.setLineWidth(0.5);
    doc.line(left, y, 560, y);
    y += 18;

    doc.setFontSize(10);
    doc.text(`Employee ID: ${emp.id}`, left, y);
    doc.text(`Name: ${emp.name}`, left + 250, y);
    y += 16;
    doc.text(`Email: ${emp.email}`, left, y);
    doc.text(`Phone: ${emp.phone}`, left + 250, y);
    y += 16;
    doc.text(`Designation: ${emp.designation}`, left, y);
    doc.text(`Joining Date: ${emp.joiningDate}`, left + 250, y);
    y += 22;

    const d = emp.details;
    const totalEarnings = calcEarnings(d);
    const net = calcNet(d);
    const rows = [
      ["Basic", d.basic],
      ["DA", d.da],
      ["HRA", d.hra],
      ["Allowances", d.allowances],
      ["Other Earnings", d.otherEarnings],
    ];
    doc.setFontSize(11);
    doc.text("Earnings", left, y);
    doc.text("Amount (₹)", left + 300, y);
    y += 14;
    doc.line(left, y, 560, y);
    y += 14;
    rows.forEach((r) => {
      doc.text(r[0], left, y);
      doc.text(String(r[1]), left + 300, y);
      y += 14;
    });
    y += 14;
    doc.line(left, y, 560, y);
    y += 14;
    doc.text("Total Earnings", left, y);
    doc.text(String(totalEarnings), left + 300, y);
    y += 18;
    doc.text("Deductions", left, y);
    doc.text(String(d.deductions), left + 300, y);
    y += 18;
    doc.text("Net Salary", left, y);
    doc.text(String(net), left + 300, y);
    y += 22;
    doc.setFontSize(9);
    doc.text("This is a computer-generated payslip.", left, y);
    doc.save(`Payslip_${emp.name}_${monthLabel}.pdf`);
  };

  const generateLast6Months = (emp) => {
    const months = [];
    const now = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString("default", {
        month: "long",
        year: "numeric",
      });
      months.push({
        label,
        net: calcNet(emp.details),
      });
    }
    return months;
  };

  // ------- Create Payroll Modal -------
  const [newEmp, setNewEmp] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    designation: "",
    joiningDate: "",
    details: {
      basic: "",
      da: "",
      hra: "",
      allowances: "",
      otherEarnings: "",
      deductions: "",
    },
  });

  const handleNewEmpChange = (key, value) => {
    setNewEmp((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleNewEmpDetailChange = (key, value) => {
    setNewEmp((prev) => ({
      ...prev,
      details: { ...prev.details, [key]: Number(value) },
    }));
  };

  const handleAddEmployee = async () => {
    if (!newEmp.id || !newEmp.name) {
      alert("Please fill all required fields");
      return;
    }
    
    try {
      // Prepare data for API
      const payrollData = {
        emp_id: newEmp.id,
        basic_salary: Number(newEmp.details.basic) || 0,
        da: Number(newEmp.details.da) || 0,
        hra: Number(newEmp.details.hra) || 0,
        allowances: Number(newEmp.details.allowances) || 0,
        other_earnings: Number(newEmp.details.otherEarnings) || 0,
        deductions: Number(newEmp.details.deductions) || 0
      };
      
      console.log('Creating payroll with data:', payrollData);
      
      // Save to database
      await superAdminCRUD.createPayroll(payrollData);
      
      // Refresh the payroll list
      await fetchPayroll();
      
      setShowCreateModal(false);
      setNewEmp({
        id: "",
        name: "",
        email: "",
        phone: "",
        designation: "",
        joiningDate: "",
        details: {
          basic: "",
          da: "",
          hra: "",
          allowances: "",
          otherEarnings: "",
          deductions: "",
        },
      });
      
      alert('Payroll created successfully!');
    } catch (error) {
      console.error('Error creating payroll:', error);
      alert('Failed to create payroll. Please try again.');
    }
  };

  // --------- SUMMARY CARD CALCULATIONS -----------
  const totalEmployees = new Set(employees.map(e => e.employeeId)).size;
  const totalPayroll = employees.reduce(
    (sum, emp) => sum + (emp.netSalary || 0),
    0
  );
  const avgSalary = totalEmployees > 0 ? totalPayroll / totalEmployees : 0;

  // --------- RETURN JSX ----------
  return (
    <div className="payroll-container">
      <div className="payroll-header">
        <h2>Super Admin Payroll Management</h2>
        <button className="add-btn" onClick={() => setShowCreateModal(true)}>
          <FaPlus style={{ marginRight: "6px" }} /> Create Payroll
        </button>
      </div>

      {/* ✅ Added Summary Cards Section */}
      <div className="summary-cards">
        <div className="card">
          <FaUsers className="card-icon users" />
          <div>
            <h4>{totalEmployees}</h4>
            <p>Total Employees</p>
          </div>
        </div>
        <div className="card">
          <FaMoneyBillWave className="card-icon payroll" />
          <div>
            <h4>₹{totalPayroll.toLocaleString()}</h4>
            <p>Total Monthly Payroll</p>
          </div>
        </div>
        <div className="card">
          <FaChartLine className="card-icon avg" />
          <div>
            <h4>₹{Math.round(avgSalary).toLocaleString()}</h4>
            <p>Average Salary</p>
          </div>
        </div>
      </div>

      {/* Existing Table */}
      <div className="table-wrapper">
        <table className="payroll-table">
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Designation</th>
              <th>Joining Date</th>
              <th>Salary (Net)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => (
              <tr key={emp.id}>
                <td>{emp.employeeId}</td>
                <td>{emp.employeeName}</td>
                <td>{emp.email || '-'}</td>
                <td>{emp.phone || '-'}</td>
                <td>{emp.designation || '-'}</td>
                <td>{emp.joiningDate || '-'}</td>
                <td>₹{(emp.netSalary || 0).toLocaleString()}</td>
                <td>
                  <div className="row-actions">
                    <button
                      className="icon-btn small"
                      title="Edit Salary"
                      onClick={() => openEditModal(idx)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="icon-btn small"
                      title="Generate Payslip"
                      onClick={() => openPayslip(emp)}
                    >
                      <FaFileInvoice />
                    </button>
                    <button
                      className="icon-btn small"
                      title="Payslip History"
                      onClick={() => openHistoryModal(emp)}
                    >
                      <FaHistory />
                    </button>
                    <button
                      className="icon-btn small delete"
                      title="Delete"
                      onClick={() => handleDelete(emp.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* All existing modals below remain unchanged */}
      {showCreateModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="modal-content wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Create New Payroll</h3>
              <button
                className="close-btn"
                onClick={() => setShowCreateModal(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-body grid-2">
              {/* input fields remain same */}
              <label>Emp ID</label>
              <input
                type="text"
                value={newEmp.id}
                onChange={(e) => handleNewEmpChange("id", e.target.value)}
              />
              <label>Name</label>
              <input
                type="text"
                value={newEmp.name}
                onChange={(e) => handleNewEmpChange("name", e.target.value)}
              />
              <label>Email</label>
              <input
                type="email"
                value={newEmp.email}
                onChange={(e) => handleNewEmpChange("email", e.target.value)}
              />
              <label>Phone</label>
              <input
                type="text"
                value={newEmp.phone}
                onChange={(e) => handleNewEmpChange("phone", e.target.value)}
              />
              <label>Designation</label>
              <input
                type="text"
                value={newEmp.designation}
                onChange={(e) =>
                  handleNewEmpChange("designation", e.target.value)
                }
              />
              <label>Joining Date</label>
              <input
                type="date"
                value={newEmp.joiningDate}
                onChange={(e) =>
                  handleNewEmpChange("joiningDate", e.target.value)
                }
              />
              <label>Basic Salary</label>
              <input
                type="number"
                value={newEmp.details.basic}
                onChange={(e) =>
                  handleNewEmpDetailChange("basic", e.target.value)
                }
              />
              <label>DA</label>
              <input
                type="number"
                value={newEmp.details.da}
                onChange={(e) => handleNewEmpDetailChange("da", e.target.value)}
              />
              <label>HRA</label>
              <input
                type="number"
                value={newEmp.details.hra}
                onChange={(e) =>
                  handleNewEmpDetailChange("hra", e.target.value)
                }
              />
              <label>Allowances</label>
              <input
                type="number"
                value={newEmp.details.allowances}
                onChange={(e) =>
                  handleNewEmpDetailChange("allowances", e.target.value)
                }
              />
              <label>Other Earnings</label>
              <input
                type="number"
                value={newEmp.details.otherEarnings}
                onChange={(e) =>
                  handleNewEmpDetailChange("otherEarnings", e.target.value)
                }
              />
              <label>Deductions</label>
              <input
                type="number"
                value={newEmp.details.deductions}
                onChange={(e) =>
                  handleNewEmpDetailChange("deductions", e.target.value)
                }
              />
            </div>

            <div className="modal-actions">
              <button
                className="modal-btn cancel"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
              <button className="modal-btn" onClick={handleAddEmployee}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {editIndex !== null && editSalary && (
        <>
          <div className="modal-overlay" onClick={closeEditModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Edit Salary - {employees[editIndex].name}</h3>
                <button className="close-btn" onClick={closeEditModal}>
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Basic Salary</label>
                  <input
                    type="number"
                    value={editSalary.basicSalary || 0}
                    onChange={(e) => handleEditChange('basicSalary', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>DA</label>
                  <input
                    type="number"
                    value={editSalary.da || 0}
                    onChange={(e) => handleEditChange('da', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>HRA</label>
                  <input
                    type="number"
                    value={editSalary.hra || 0}
                    onChange={(e) => handleEditChange('hra', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Allowances</label>
                  <input
                    type="number"
                    value={editSalary.allowances || 0}
                    onChange={(e) => handleEditChange('allowances', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Other Earnings</label>
                  <input
                    type="number"
                    value={editSalary.otherEarnings || 0}
                    onChange={(e) => handleEditChange('otherEarnings', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Deductions</label>
                  <input
                    type="number"
                    value={editSalary.deductions || 0}
                    onChange={(e) => handleEditChange('deductions', e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button className="modal-btn cancel" onClick={closeEditModal}>
                  Cancel
                </button>
                <button className="modal-btn" onClick={saveEdit}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {historyEmployee && (
        <>
          <div className="modal-overlay" onClick={closeHistoryModal}>
            <div className="history-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Last 6 Months Payslips - {historyEmployee.name}</h3>
                <button className="close" onClick={closeHistoryModal}>
                  ×
                </button>
              </div>
              <div className="modal-body">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Net Salary (₹)</th>
                      <th>Download</th>
                    </tr>
                  </thead>
                  <tbody>
                    {generateLast6Months(historyEmployee).map((m, i) => (
                      <tr key={i}>
                        <td>{m.label}</td>
                        <td>₹{m.net.toLocaleString()}</td>
                        <td>
                          <button
                            className="btn download"
                            onClick={() =>
                              downloadPayslipPDF(historyEmployee, m.label)
                            }
                          >
                            <FaDownload style={{ marginRight: 6 }} /> PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

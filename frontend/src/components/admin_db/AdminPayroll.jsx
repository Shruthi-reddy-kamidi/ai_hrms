import React, { useState, useMemo, useEffect } from "react";
import "./AdminPayroll.css";
import {
  FaFileInvoice,
  FaDownload,
  FaHistory,
  FaSearch,
  FaMoneyBillWave,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";
import { jsPDF } from "jspdf";
import * as payrollApi from "./payrollApi";

export default function AdminPayroll() {
  const [searchTerm, setSearchTerm] = useState("");
  const [historyEmployee, setHistoryEmployee] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch payroll data on component mount
  useEffect(() => {
    fetchPayrollData();
  }, []);

  const fetchPayrollData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await payrollApi.getPayroll();
      console.log('Fetched payroll data:', data);
      
      // Transform payroll data to match component expectations
      const transformedData = Array.isArray(data) ? data.map(payroll => ({
        id: payroll.empId,
        name: payroll.empName,
        email: payroll.empEmail || "",
        phone: payroll.empPhone || "",
        designation: payroll.designation || "Employee",
        details: {
          basic: payroll.basicSalary || 0,
          da: payroll.da || 0,
          hra: payroll.hra || 0,
          allowances: payroll.allowances || 0,
          otherEarnings: payroll.otherEarnings || 0,
          deductions: payroll.deductions || 0,
        }
      })) : [];
      
      setEmployees(transformedData);
    } catch (err) {
      console.error('Error fetching payroll:', err);
      setError(err.message || 'Failed to fetch payroll data');
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const fallbackEmployees = [
    {
      id: 101,
      name: "Prathap",
      email: "prathap@eversoft.com",
      phone: "9876543210",
      designation: "Software Engineer",
      joiningDate: "2024-05-15",
      salary: 65000,
      details: {
        basic: 30000,
        da: 8000,
        hra: 10000,
        allowances: 5000,
        otherEarnings: 0,
        deductions: 2000,
      },
    },
    {
      id: 102,
      name: "Manju",
      email: "manju@eversoft.com",
      phone: "9123456780",
      designation: "Backend Developer",
      joiningDate: "2024-06-10",
      salary: 72000,
      details: {
        basic: 35000,
        da: 9000,
        hra: 11000,
        allowances: 6000,
        otherEarnings: 0,
        deductions: 3000,
      },
    },
    {
      id: 103,
      name: "Pavan",
      email: "pavan@eversoft.com",
      phone: "9988776655",
      designation: "Frontend Developer",
      joiningDate: "2024-07-01",
      salary: 68000,
      details: {
        basic: 32000,
        da: 8500,
        hra: 9500,
        allowances: 5500,
        otherEarnings: 0,
        deductions: 1500,
      },
    },
  ];

  const calcEarnings = (d) => {
    return (
      Number(d.basicSalary || 0) +
      Number(d.da || 0) +
      Number(d.hra || 0) +
      Number(d.allowances || 0) +
      Number(d.otherEarnings || 0)
    );
  };

  const calcNet = (d) => calcEarnings(d) - Number(d.deductions || 0);

  const filteredEmployees = useMemo(() => {
    return employees.filter(
      (e) =>
        (e.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (e.id || '').toString().includes(searchTerm)
    );
  }, [searchTerm, employees]);

  const totalEmployees = employees.length;
  const totalPayroll = employees.reduce(
    (sum, e) => sum + calcNet(e.details),
    0
  );
  const avgSalary = totalEmployees ? totalPayroll / totalEmployees : 0;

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
    doc.line(left, y, 560, y);
    y += 18;

    doc.text(`Employee ID: ${emp.id}`, left, y);
    doc.text(`Name: ${emp.name}`, left + 250, y);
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
    doc.text("This is a system-generated payslip.", left, y);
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

  return (
    <div className="admin-payroll-container">
      <header className="admin-payroll-header">
        <h2>HR / Admin Payroll Dashboard</h2>
      </header>

      {/* Summary Cards */}
      {/* <div className="summary-cards">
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
      </div> */}

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch />
        <input
          type="text"
          placeholder="Search by name or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Payroll Table */}
      <div className="table-wrapper">
        <table className="payroll-table">
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Net Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length ? (
              filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.designation}</td>
                  <td>₹{calcNet(emp.details).toLocaleString()}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-btn"
                        title="Generate Payslip"
                        onClick={() => downloadPayslipPDF(emp)}
                      >
                        <FaFileInvoice />
                      </button>
                      <button
                        className="icon-btn"
                        title="Payslip History"
                        onClick={() => setHistoryEmployee(emp)}
                      >
                        <FaHistory />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAYSLIP HISTORY MODAL */}
      {historyEmployee && (
        <div className="modal-overlay" onClick={() => setHistoryEmployee(null)}>
          <div className="history-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Payslip History - {historyEmployee.name}</h3>
              <button
                className="close"
                onClick={() => setHistoryEmployee(null)}
              >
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
                          <FaDownload /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

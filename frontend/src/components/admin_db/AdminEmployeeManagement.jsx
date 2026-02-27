import { useState, useEffect } from 'react';
import adminCRUD from '../../services/adminCRUD';
import './AdminEmployeeManagement.css';

/**
 * Admin Employee Management Component
 * Uses centralized adminCRUD service to manage employees
 */
export default function AdminEmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState({
    emp_name: '',
    emp_email: '',
    emp_phone: '',
    emp_address: '',
    emp_dob: '',
    emp_blood_group: '',
    joining_date: '',
    emp_role: 'Employee',
    status: 1
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await adminCRUD.getEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch employees:', error);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchTerm(query);

    if (query.trim() === '') {
      fetchEmployees();
    } else {
      try {
        const results = await adminCRUD.searchEmployees(query);
        setEmployees(Array.isArray(results) ? results : []);
      } catch (error) {
        console.error('Search failed:', error);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    try {
      await adminCRUD.createEmployee(formData);
      setFormData({
        emp_name: '',
        emp_email: '',
        emp_phone: '',
        emp_address: '',
        emp_dob: '',
        emp_blood_group: '',
        joining_date: '',
        emp_role: 'Employee',
        status: 1
      });
      setShowCreateForm(false);
      fetchEmployees();
      alert('Employee created successfully!');
    } catch (error) {
      console.error('Create failed:', error);
      alert('Failed to create employee: ' + error.message);
    }
  };

  const handleUpdateEmployee = async (e) => {
    e.preventDefault();
    if (!selectedEmployee) return;

    try {
      await adminCRUD.updateEmployee(selectedEmployee.id, formData);
      setSelectedEmployee(null);
      setFormData({
        emp_name: '',
        emp_email: '',
        emp_phone: '',
        emp_address: '',
        emp_dob: '',
        emp_blood_group: '',
        joining_date: '',
        emp_role: 'Employee',
        status: 1
      });
      fetchEmployees();
      alert('Employee updated successfully!');
    } catch (error) {
      console.error('Update failed:', error);
      alert('Failed to update employee: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await adminCRUD.deleteEmployee(id);
        fetchEmployees();
        alert('Employee deleted successfully!');
      } catch (error) {
        console.error('Delete failed:', error);
        alert('Failed to delete employee: ' + error.message);
      }
    }
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setFormData({
      emp_name: employee.name || '',
      emp_email: employee.email || '',
      emp_phone: employee.phone || '',
      emp_address: employee.address || '',
      emp_dob: employee.dob || '',
      emp_blood_group: employee.bloodGroup || '',
      joining_date: employee.joiningDate || '',
      emp_role: employee.role || 'Employee',
      status: employee.status || 1
    });
  };

  if (loading) return <div className="loading">Loading employees...</div>;

  return (
    <div className="admin-employee-management">
      <h2>Employee Management</h2>

      <div className="controls-section">
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
        <button
          onClick={() => {
            setShowCreateForm(!showCreateForm);
            setSelectedEmployee(null);
            setFormData({
              emp_name: '',
              emp_email: '',
              emp_phone: '',
              emp_address: '',
              emp_dob: '',
              emp_blood_group: '',
              joining_date: '',
              emp_role: 'Employee',
              status: 1
            });
          }}
          className="btn-primary"
        >
          {showCreateForm ? 'Cancel' : '+ Add Employee'}
        </button>
      </div>

      {(showCreateForm || selectedEmployee) && (
        <form onSubmit={selectedEmployee ? handleUpdateEmployee : handleCreateEmployee} className="employee-form">
          <h3>{selectedEmployee ? 'Edit Employee' : 'Create New Employee'}</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="emp_name"
                value={formData.emp_name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="emp_email"
                value={formData.emp_email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="emp_phone"
                value={formData.emp_phone}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="emp_address"
                value={formData.emp_address}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="emp_dob"
                value={formData.emp_dob}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Blood Group</label>
              <input
                type="text"
                name="emp_blood_group"
                value={formData.emp_blood_group}
                onChange={handleInputChange}
                placeholder="e.g., O+"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Joining Date</label>
              <input
                type="date"
                name="joining_date"
                value={formData.joining_date}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select
                name="emp_role"
                value={formData.emp_role}
                onChange={handleInputChange}
              >
                <option value="Employee">Employee</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
              >
                <option value={1}>Active</option>
                <option value={0}>Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {selectedEmployee ? 'Update Employee' : 'Create Employee'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedEmployee(null);
                setShowCreateForm(false);
                setFormData({
                  emp_name: '',
                  emp_email: '',
                  emp_phone: '',
                  emp_address: '',
                  emp_dob: '',
                  emp_blood_group: '',
                  joining_date: '',
                  emp_role: 'Employee',
                  status: 1
                });
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="employees-section">
        <h3>Employee List ({employees.length})</h3>
        {employees.length === 0 ? (
          <p className="no-data">No employees found</p>
        ) : (
          <table className="employees-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.role}</td>
                  <td>{emp.status ? 'Active' : 'Inactive'}</td>
                  <td className="actions">
                    <button
                      onClick={() => handleEditEmployee(emp)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

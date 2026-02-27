import React, { useState, useEffect } from 'react';
import { getEmployees, updateEmployee, deleteEmployee } from '../super_admin_db/employeeApi';
import CreateEmployee from '../super_admin_db/CreateEmployee';
import './EmployeeList.css';

const EmployeeList = ({ isAdmin, onView, onEdit }) => {
  const [filterBy, setFilterBy] = useState('empId');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [employees, setEmployees] = useState([]);

  const handleDelete = async (empId) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        setLoading(true);
        await deleteEmployee(empId);
        // Remove the deleted employee from the list
        setEmployees(prevEmployees => 
          prevEmployees.filter(emp => emp.emp_id !== empId)
        );
        alert('Employee deleted successfully');
      } catch (error) {
        console.error('Error deleting employee:', error);
        alert('Failed to delete employee. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await getEmployees();
      setEmployees(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching employees:', err);
      setError('Failed to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleView = (employee) => {
    setSelectedEmployee(employee);
    setShowViewModal(true);
  };

  const handleEdit = (employee) => {
    console.log('Editing employee:', employee);
    // Format the employee data properly for the form
    const formattedEmployee = {
      ...employee,
      emp_dob: employee.emp_dob ? new Date(employee.emp_dob).toISOString().split('T')[0] : '',
      joining_date: employee.joining_date ? new Date(employee.joining_date).toISOString().split('T')[0] : ''
    };
    setSelectedEmployee(formattedEmployee);
    setShowCreateModal(true);
  };

  const handleUpdateSuccess = (updatedEmployee) => {
    setEmployees(prevEmployees => 
      prevEmployees.map(emp => 
        emp.emp_id === updatedEmployee.emp_id ? updatedEmployee : emp
      )
    );
    fetchEmployees(); // Refresh the list to ensure we have the latest data
  };

  return (
    <div className="employee-list-container">
      <div className="list-header">
        <div className="filters">
          <select 
            className="filter-dropdown"
            value={filterBy} 
            onChange={(e) => setFilterBy(e.target.value)}
          >
            <option value="empId">Employee ID</option>
            <option value="empName">Employee Name</option>
          </select>
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {isAdmin && (
          <button 
            className="create-btn"
            onClick={() => setShowCreateModal(true)}
          >
            Create Employee
          </button>
        )}
      </div>
      
      {showCreateModal && (
        <CreateEmployee
          onClose={() => {
            setShowCreateModal(false);
            setSelectedEmployee(null);
          }}
          onSuccess={handleUpdateSuccess}
          employee={selectedEmployee}
        />
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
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
            {Array.isArray(employees) && employees.length > 0 ? (
              employees
                .filter(emp => {
                  const searchLower = (searchQuery || '').toLowerCase();
                  if (filterBy === 'empId') {
                    return (emp?.emp_id || '').toString().toLowerCase().includes(searchLower);
                  } else {
                    return (emp?.emp_name || '').toLowerCase().includes(searchLower);
                  }
                })
                .map((employee, index) => (
                  <tr key={employee.emp_id}>
                    <td>{index + 1}</td>
                    <td>{employee.emp_id}</td>
                    <td>{employee.emp_name}</td>
                    <td>{employee.emp_phone}</td>
                    <td>{employee.emp_email}</td>
                    <td>{employee.emp_dob}</td>
                    <td>{employee.emp_address}</td>
                    <td>{employee.emp_blood_group}</td>
                    <td>{employee.joining_date}</td>
                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={employee.status}
                        onChange={() => {
                          if (isAdmin) {
                            setEmployees(emps =>
                              emps.map((emp, idx) =>
                                emp.empId === employee.empId
                                  ? { ...emp, status: !emp.status }
                                  : emp
                              )
                            );
                          }
                        }}
                        disabled={!isAdmin}
                      />
                      <span className="slider round"></span>
                    </label>
                  </td>
                  <td className="actions">
                    <button 
                      onClick={() => onView(employee)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {isAdmin && (
                      <>
                        <button
                          onClick={() => handleEdit(employee)}
                          className="text-yellow-600 hover:text-yellow-800 ml-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(employee.emp_id)}
                          className="text-red-600 hover:text-red-800 ml-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '20px' }}>
                  {loading ? 'Loading employees...' : 'No employees found'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
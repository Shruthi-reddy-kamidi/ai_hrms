import { useState } from 'react';
import EmployeeList from '../components/employee/EmployeeList';
import CreateEmployee from '../components/employee/CreateEmployee';
import EmployeeViewModal from '../components/employee/EmployeeViewModal';

export default function Employees() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [user] = useState(JSON.parse(localStorage.getItem('current_user')));

  const isAdmin = user?.role === 'admin' || user?.role === 'superadmin';

  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowViewModal(true);
  };

  const handleCreateClick = () => {
    setSelectedEmployee(null);
    setShowCreateModal(true);
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowCreateModal(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Employees</h1>
        {isAdmin && (
          <button
            onClick={handleCreateClick}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Create Employee
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow">
        <EmployeeList
          isAdmin={isAdmin}
          onView={handleViewEmployee}
          onEdit={handleEditEmployee}
        />
      </div>

      {showCreateModal && (
        <CreateEmployee
          onClose={() => {
            setShowCreateModal(false);
            setSelectedEmployee(null);
          }}
          employee={selectedEmployee}
        />
      )}

      {showViewModal && selectedEmployee && (
        <EmployeeViewModal
          employee={selectedEmployee}
          onClose={() => {
            setShowViewModal(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
}

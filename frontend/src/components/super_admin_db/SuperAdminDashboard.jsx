import { useEffect, useState } from "react";
import DashboardCard from "../super_admin_db/DashboardCard";
import SuperadminEmployeeList from "./SuperadminEmployeeList";
import CreateEmployee from "../super_admin_db/CreateEmployee";
import EmployeeViewModal from "../super_admin_db/EmployeeViewModal";
import DashboardLogoSection from "./DashboardLogoSection";
import LandingPageManager from "./LandingPageManager";

export default function SuperAdminDashboard() {
  const [user, setUser] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("current_user"));
    setUser(userData);
  }, []);

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Super Admin Dashboard</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Companies"
          value="5"
          trend="+1 this month"
          trendUp={true}
        />
        <DashboardCard
          title="Total Employess"
          value="12"
          trend="Active admins"
          trendUp={true}
        />
        <DashboardCard
          title="System Status"
          value="Healthy"
          trend="All systems operational"
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <section>
          <h2 className="text-lg font-medium mb-3">Company Branding</h2>
          <DashboardLogoSection />
        </section>

        <section>
          <h2 className="text-lg font-medium mb-3">Landing Page Content</h2>
          <div className="bg-white rounded-lg shadow">
            <LandingPageManager />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-medium mb-3">Employee Management</h2>
          <div className="bg-white p-4 rounded-lg shadow">
            <SuperadminEmployeeList
              isAdmin={true}
              onView={(employee) => {
                setSelectedEmployee(employee);
                setShowViewModal(true);
              }}
            />
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section>
            <h2 className="text-lg font-medium mb-3">
              Recent Company Registrations
            </h2>
            <div className="bg-white p-4 rounded-lg shadow">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="pb-2">Company Name</th>
                    <th className="pb-2">Admin</th>
                    <th className="pb-2">Registration Date</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3">Tech Corp</td>
                    <td className="py-3">Sarah Johnson</td>
                    <td className="py-3">2025-09-01</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                        Active
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3">Global Solutions</td>
                    <td className="py-3">Mike Chen</td>
                    <td className="py-3">2025-08-28</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                        Pending
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-medium mb-3">System Notifications</h2>
            <div className="bg-white p-4 rounded-lg shadow space-y-4">
              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <div className="text-blue-600">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium">System Update Scheduled</h3>
                  <p className="text-sm text-gray-600">
                    Maintenance window: Sept 15, 2AM - 4AM
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg">
                <div className="text-green-600">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium">Backup Completed</h3>
                  <p className="text-sm text-gray-600">
                    Daily backup successful - Sept 11, 1AM
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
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

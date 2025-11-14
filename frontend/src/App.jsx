import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { initializeDemoUsers } from "./services/demoSetup";
import { auth } from "./services/auth";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const isAuthed = await auth.isAuthenticated();
      setIsAuthenticated(isAuthed);
      setLoading(false);
      if (!isAuthed) {
        navigate("/login", { state: { from: location }, replace: true });
      }
    };
    checkAuth();
  }, [navigate, location]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : null;
};

// Super Admin
import SuperadminEmployeeList from "./components/super_admin_db/SuperadminEmployeeList";
import SuperadminClock from "./components/super_admin_db/SuperadminClock";
import LogoManagement from "./components/super_admin_db/LogoManagement";
import Supersidebar from "./components/super_admin_db/Supersidebar";
import Supernavbar from "./components/super_admin_db/Supernavbar";
import SuperAdminDashboard from "./components/super_admin_db/SuperAdminDashboard";
import SuperadminAttendance from "./components/super_admin_db/SuperadminAttendance";
import Dashboard from "./components/super_admin_db/Dashboard";
import SuperadminLeaveManagement from "./components/super_admin_db/SuperadminLeaveManagement";
import SystemSettings from "./components/super_admin_db/SystemSettings";
import SuperAdminProfile from "./components/super_admin_db/SuperAdminProfile";
import Payroll from "./components/super_admin_db/SuperAdminPayroll";
import SuperAdminProjectManagement from "./components/super_admin_db/SuperadminProjectmanagement";
import SuperadminTaskManagement from "./components/super_admin_db/SuperadminTaskmanagement";
import LandingPageManager from "./components/super_admin_db/LandingPageManager";

// Admin
import AdminEmployeeList from "./components/admin_db/AdminEmployeeList";
import Adminsidebar from "./components/admin_db/Adminsidebar";
import Adminnavbar from "./components/admin_db/Adminnavbar";
import AdminDashboard from "./components/admin_db/AdminDashboard";
import AdminAttendance from "./components/admin_db/AdminAttendance";
import AdminClock from "./components/admin_db/AdminClock";
import EmployeeList from "./components/admin_db/EmployeeList";
import AdminProfile from "./components/admin_db/AdminProfile";
import AdminProjectManagement from "./components/admin_db/AdminProjectManagement";
import AdminTaskManagement from "./components/admin_db/AdminTaskManagement";
import AdminLeavemanagement from "./components/admin_db/AdminLeavemanagement";
import AdminPayroll from "./components/admin_db/AdminPayroll";

// Employee
import Empsidebar from "./components/employee_db/Empsidebar";
import Empnavbar from "./components/employee_db/Empnavbar";
import EmployeeDashboard from "./components/employee_db/EmployeeDashboard";
import EmpProfile from "./components/employee_db/EmpProfile";
import EmpAttendance from "./components/employee_db/EmpAttendance";
import EmpShifts from "./components/employee_db/EmpShifts";
import EmpLeave from "./components/employee_db/EmpLeave";
import AccountSettings from "./components/employee_db/AccountSettings";
import EmployeeProjectManagement from "./components/employee_db/EmployeeProjectManagement";
import EmployeeTaskManagement from "./components/employee_db/EmployeeTaskManagement";

// Auth
import Login from "./components/login_signup/Login";
import Signup from "./components/login_signup/Signup";
import ForgotPassword from "./components/login_signup/ForgotPassword";
import LandingPage from "./components/login_signup/LandingPage";
import DashboardProfile from "./components/shared/DashboardProfile";

// Import auth.css globally
import "./components/login_signup/auth.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(auth.isLoggedIn());
  const [userRole, setUserRole] = useState(auth.getRole());

  useEffect(() => {
    initializeDemoUsers();

    const handleAuthChange = () => {
      setIsLoggedIn(auth.isLoggedIn());
      setUserRole(auth.getRole());
    };

    window.addEventListener("hrms_auth_change", handleAuthChange);
    return () =>
      window.removeEventListener("hrms_auth_change", handleAuthChange);
  }, []);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const getDashboardPath = () => {
    switch (userRole) {
      case "superadmin":
        return "/super_admin_db/dashboard";
      case "admin":
        return "/admin_db/dashboard";
      case "employee":
        return "/employee_db/dashboard";
      default:
        return "/login";
    }
  };

  const hasPermission = (allowedRoles) => allowedRoles.includes(userRole);

  // Layouts
  const SuperAdminLayout = ({ children }) => (
    <div className="flex h-screen">
      <Supersidebar sidebarCollapsed={sidebarCollapsed} />
      <div className="flex flex-col flex-1">
        <Supernavbar
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <main className="overflow-auto bg-gray-50 flex-1">{children}</main>
      </div>
    </div>
  );

  const AdminLayout = ({ children }) => (
    <div className="flex h-screen">
      <Adminsidebar sidebarCollapsed={sidebarCollapsed} />
      <div className="flex flex-col flex-1">
        <Adminnavbar
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <main className="overflow-auto bg-gray-50 flex-1">{children}</main>
      </div>
    </div>
  );

  const EmployeeLayout = ({ children }) => (
    <div className="flex h-screen">
      <Empsidebar sidebarCollapsed={sidebarCollapsed} />
      <div className="flex flex-col flex-1">
        <Empnavbar
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <main className="overflow-auto bg-gray-50 flex-1">{children}</main>
      </div>
    </div>
  );

  return (
    <Routes>
      {/* Public Routes with animation for Login/Signup */}
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <Navigate to={getDashboardPath()} replace />
          ) : (
            <LandingPage />
          )
        }
      />
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to={getDashboardPath()} replace />
          ) : (
            <div className="fade-scale-enter">
              <Login />
            </div>
          )
        }
      />
      <Route
        path="/forgot-password"
        element={
          isLoggedIn ? (
            <Navigate to={getDashboardPath()} replace />
          ) : (
            <div className="fade-scale-enter">
              <ForgotPassword />
            </div>
          )
        }
      />
      <Route
        path="/signup"
        element={
          isLoggedIn ? (
            <Navigate to={getDashboardPath()} replace />
          ) : (
            <div className="fade-scale-enter">
              <Signup />
            </div>
          )
        }
      />

      {/* Super Admin Routes */}
      <Route
        path="/super_admin_db/dashboard"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperAdminDashboard />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/super-admin/profile"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperAdminProfile />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/super_admin_db/logo-management"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <LogoManagement />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-employee-list"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperadminEmployeeList />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-clock"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperadminClock />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-attendance"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperadminAttendance />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-leave-management"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperadminLeaveManagement />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-payroll"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <Payroll />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-project-management"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperAdminProjectManagement />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/superadmin-task-management"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SuperadminTaskManagement />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin_db/dashboard"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/admin/profile"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminProfile />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/admin-employee-list"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminEmployeeList />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/admin-attendance"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminAttendance />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/admin-clock"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminClock />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee-list"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <EmployeeList />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/project-management"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminProjectManagement />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/task-management"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminTaskManagement />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/leave-management"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminLeavemanagement />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/payroll-management"
        element={
          isLoggedIn && hasPermission(["admin"]) ? (
            <AdminLayout>
              <AdminPayroll />
            </AdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Employee Routes */}
      <Route
        path="/employee_db/dashboard"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmployeeDashboard />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/profile"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmpProfile />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/attendance"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmpAttendance />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/shifts"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmpShifts />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/leave"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmpLeave />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/project-management"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmployeeProjectManagement />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/task-management"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmployeeTaskManagement />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee/leave"
        element={
          isLoggedIn && hasPermission(["employee"]) ? (
            <EmployeeLayout>
              <EmpLeave />
            </EmployeeLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Settings Routes */}
      <Route
        path="/super_admin_db/system-settings"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <SystemSettings />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/super_admin_db/logo-management"
        element={
          <ProtectedRoute>
            <div className="h-screen flex dark:bg-gray-900">
              <Supersidebar />
              <div className="flex-1">
                <Supernavbar />
                <div className="p-4">
                  <LogoManagement />
                </div>
              </div>
            </div>
          </ProtectedRoute>
        }
      />
      <Route
        path="/super_admin_db/landing-page"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <LandingPageManager />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/super_admin_db/logo-management"
        element={
          isLoggedIn && hasPermission(["superadmin"]) ? (
            <SuperAdminLayout>
              <LogoManagement />
            </SuperAdminLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/employee_db/account-settings"
        element={
          isLoggedIn && hasPermission(["employee", "admin", "superadmin"]) ? (
            userRole === "superadmin" ? (
              <SuperAdminLayout>
                <AccountSettings />
              </SuperAdminLayout>
            ) : userRole === "admin" ? (
              <AdminLayout>
                <AccountSettings />
              </AdminLayout>
            ) : (
              <EmployeeLayout>
                <AccountSettings />
              </EmployeeLayout>
            )
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Profile (all roles) */}
      <Route
        path="/profile"
        element={
          isLoggedIn ? (
            userRole === "superadmin" ? (
              <SuperAdminLayout>
                <DashboardProfile />
              </SuperAdminLayout>
            ) : userRole === "admin" ? (
              <AdminLayout>
                <DashboardProfile />
              </AdminLayout>
            ) : (
              <EmployeeLayout>
                <DashboardProfile />
              </EmployeeLayout>
            )
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Catch-all */}
      <Route
        path="*"
        element={
          isLoggedIn ? (
            <Navigate to={getDashboardPath()} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

export default App;

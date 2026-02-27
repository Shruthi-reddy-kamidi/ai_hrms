import Navbar from '../shared/Navbar';

export default function EmpNavbar({ setSidebarCollapsed }) {
  return <Navbar setSidebarCollapsed={setSidebarCollapsed} role='employee' />;
}

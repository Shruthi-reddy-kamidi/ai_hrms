import Navbar from "../shared/Navbar";

export default function AdminNavbar({ setSidebarCollapsed }) {
  return <Navbar setSidebarCollapsed={setSidebarCollapsed} role="admin" />;
}

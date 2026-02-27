import Navbar from "../shared/Navbar";

export default function SuperNavbar({ setSidebarCollapsed }) {
  return <Navbar setSidebarCollapsed={setSidebarCollapsed} role="superadmin" />;
}

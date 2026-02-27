// Authentication utility functions
export const auth = {
  login: (user, userRole) => {
    localStorage.setItem("hrms_logged_in", "true");
    localStorage.setItem("current_user", JSON.stringify(user));
    localStorage.setItem("hrms_user_role", userRole);
    window.dispatchEvent(new Event("hrms_auth_change"));
  },

  logout: () => {
    localStorage.removeItem("hrms_logged_in");
    localStorage.removeItem("current_user");
    localStorage.removeItem("hrms_user_role");
    window.dispatchEvent(new Event("hrms_auth_change"));
  },

  isLoggedIn: () => {
    return localStorage.getItem("hrms_logged_in") === "true";
  },

  isAuthenticated: async () => {
    return localStorage.getItem("hrms_logged_in") === "true";
  },

  getUser: () => {
    const user = localStorage.getItem("current_user");
    return user ? JSON.parse(user) : null;
  },

  getRole: () => {
    return localStorage.getItem("hrms_user_role") || "";
  },

  getDashboardPath: (role) => {
    switch (role) {
      case "superadmin":
        return "/super_admin_db/dashboard";
      case "admin":
        return "/admin_db/dashboard";
      case "employee":
        return "/employee_db/dashboard";
      default:
        return "/login";
    }
  }
};
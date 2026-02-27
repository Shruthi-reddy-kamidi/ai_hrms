// Initialize demo users in localStorage
export const initializeDemoUsers = () => {
  const demoUsers = [
    {
      id: 'SA001',
      name: 'Super Admin',
      email: 'superadmin@demo.com',
      password: 'super123',
      department: 'Executive',
      position: 'System Administrator',
      phone: '+1 234-567-8900',
      address: '123 Admin Street',
      role: 'superadmin'
    },
    {
      id: 'ADM001',
      name: 'Admin User',
      email: 'admin@demo.com',
      password: 'admin123',
      department: 'Administration',
      position: 'Department Administrator',
      phone: '+1 234-567-8901',
      address: '456 Admin Avenue',
      role: 'admin'
    },
    {
      id: 'EMP001',
      name: 'Employee User',
      email: 'employee@demo.com',
      password: 'emp123',
      department: 'IT',
      position: 'Software Developer',
      phone: '+1 234-567-8902',
      address: '789 Employee Lane',
      role: 'employee'
    }
  ];

  // Only initialize if not already present
  if (!localStorage.getItem('hrms_users')) {
    localStorage.setItem('hrms_users', JSON.stringify(demoUsers));
  }
};
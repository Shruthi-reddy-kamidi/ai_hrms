// Check what demo users are stored in localStorage
console.log('=== Demo Users Check ===');

const demoUsers = [
  {
    slno: 1,
    id: 1,
    emp_id: 'ES012',
    name: 'Employee User',
    email: 'employee@demo.com',
    password: 'emp123',
    role: 'employee',
    emp_role: 'Employee'
  },
  {
    slno: 2,
    id: 2,
    emp_id: 'AD001',
    name: 'Admin User',
    email: 'admin@demo.com',
    password: 'admin123',
    role: 'admin',
    emp_role: 'Admin'
  },
  {
    slno: 3,
    id: 3,
    emp_id: 'SA001',
    name: 'Super Admin',
    email: 'superadmin@demo.com',
    password: 'super123',
    role: 'superadmin',
    emp_role: 'Super Admin'
  }
];

console.log('Setting demo users in localStorage...');
localStorage.setItem('demo_users', JSON.stringify(demoUsers));
console.log('Demo users set successfully');

// Check current user
const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
console.log('Current user:', currentUser);
console.log('Current user slno:', currentUser.slno);
console.log('Current user id:', currentUser.id);
console.log('Current user emp_id:', currentUser.emp_id);
// Debug script to check what data is in localStorage
console.log('=== localStorage Debug ===');
console.log('hrms_logged_in:', localStorage.getItem('hrms_logged_in'));
console.log('current_user:', localStorage.getItem('current_user'));

const currentUser = JSON.parse(localStorage.getItem('current_user') || '{}');
console.log('Parsed current_user:', currentUser);
console.log('User ID from current_user:', currentUser.id);
console.log('User emp_id from current_user:', currentUser.emp_id);

// Test what the frontend would send
const updateData = {
  name: 'Test Name',
  email: 'test@demo.com', 
  role: 'Employee'
};

console.log('Update data that would be sent:', updateData);
console.log('JSON stringified:', JSON.stringify(updateData));
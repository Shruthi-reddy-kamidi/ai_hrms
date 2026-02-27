// Test script to verify admin endpoints
(async () => {
  try {
    console.log('Testing /api/admin/test endpoint...');
    const response = await fetch('http://localhost:3001/api/admin/test');
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
  
  try {
    console.log('\nTesting /api/admin/employees endpoint...');
    const response = await fetch('http://localhost:3001/api/admin/employees');
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response data count:', data.data?.length || 0);
    console.log('First employee:', data.data?.[0]);
  } catch (err) {
    console.error('Error:', err.message);
  }
  
  try {
    console.log('\nTesting /api/super-admin/employees endpoint...');
    const response = await fetch('http://localhost:3001/api/super-admin/employees');
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response data count:', data.data?.length || 0);
    console.log('First employee:', data.data?.[0]);
  } catch (err) {
    console.error('Error:', err.message);
  }
})();

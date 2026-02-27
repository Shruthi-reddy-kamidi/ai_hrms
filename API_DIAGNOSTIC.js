/**
 * Diagnostic: Test Super Admin API Endpoints
 * Copy this into browser console to test if APIs are working
 */

async function testSuperAdminAPIs() {
  const baseURL = 'http://localhost:3001/api/super-admin';
  
  console.log('🧪 Testing Super Admin APIs...\n');
  
  const endpoints = [
    { name: 'Employees', url: '/employees' },
    { name: 'Leave History', url: '/leave-history' },
    { name: 'Payroll', url: '/payroll' },
    { name: 'Projects', url: '/projects' },
    { name: 'Tasks', url: '/tasks' },
    { name: 'Attendance', url: '/attendance' },
    { name: 'Clock In/Out', url: '/clockinout' },
  ];
  
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${baseURL}${endpoint.url}`);
      const data = await response.json();
      
      if (response.ok) {
        console.log(`✅ ${endpoint.name}: ${data.data?.length || 0} records`);
        if (data.data?.length > 0) {
          console.log(`   Sample:`, data.data[0]);
        } else {
          console.log(`   ⚠️  No data in table`);
        }
      } else {
        console.error(`❌ ${endpoint.name}: ${response.status} - ${data.error}`);
      }
    } catch (error) {
      console.error(`❌ ${endpoint.name}: ${error.message}`);
    }
  }
  
  console.log('\n📊 API Test Complete');
  console.log('If you see ✅ with 0 records, the database tables are empty');
  console.log('If you see ❌ errors, the backend API has issues');
}

// Run the test
testSuperAdminAPIs();

import superAdminConnector from './super-admin-db-connector.js';

async function testAllEndpoints() {
  const endpoints = [
    { name: 'employees', method: () => superAdminConnector.getEmployees() },
    { name: 'payroll', method: () => superAdminConnector.getPayroll() },
    { name: 'leave', method: () => superAdminConnector.getLeaveHistory() },
    { name: 'attendance', method: () => superAdminConnector.getAttendance() },
    { name: 'clockinout', method: () => superAdminConnector.getClockInOut() },
    { name: 'projects', method: () => superAdminConnector.getProjects() },
    { name: 'tasks', method: () => superAdminConnector.getTasks() }
  ];

  console.log('\n===== TESTING ALL ENDPOINTS =====\n');

  for (const endpoint of endpoints) {
    try {
      const data = await endpoint.method();
      console.log(`✅ ${endpoint.name}: ${data.length} records`);
      if (data.length > 0) {
        console.log(`   Sample: ${JSON.stringify(data[0]).substring(0, 100)}...`);
      }
    } catch (error) {
      console.log(`❌ ${endpoint.name}: ${error.message}`);
    }
  }
  
  process.exit(0);
}

testAllEndpoints();

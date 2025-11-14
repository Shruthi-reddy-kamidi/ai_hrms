import superAdminConnector from './super-admin-db-connector.js';

async function testAPI() {
  try {
    console.log('Testing getClockInOut...');
    const result = await superAdminConnector.getClockInOut();
    console.log(`Success! Found ${result.length} records`);
    console.log('First record:', result[0]);
  } catch (error) {
    console.error('Error:', error);
  }
  process.exit(0);
}

testAPI();
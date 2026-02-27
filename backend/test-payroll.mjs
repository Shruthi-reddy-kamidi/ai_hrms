import superAdminConnector from './super-admin-db-connector.js';

async function test() {
  try {
    console.log('Testing payroll fetch...');
    const payroll = await superAdminConnector.getPayroll();
    console.log(`✅ Success: ${payroll.length} records`);
    if (payroll.length > 0) {
      console.log('Sample:', payroll[0]);
    }
  } catch (e) {
    console.error('❌ Error:', e.message);
    console.error('Stack:', e.stack);
  }
  process.exit(0);
}

test();

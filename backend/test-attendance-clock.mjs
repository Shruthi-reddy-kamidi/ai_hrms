import superAdminConnector from './super-admin-db-connector.js';

async function test() {
  try {
    console.log('Testing attendance...');
    const att = await superAdminConnector.getAttendance();
    console.log(`✅ Attendance: ${att.length} records`);
    if (att.length > 0) {
      console.log('Sample:', JSON.stringify(att[0], null, 2));
    }

    console.log('\nTesting clock in/out...');
    const clock = await superAdminConnector.getClockInOut();
    console.log(`✅ Clock: ${clock.length} records`);
    if (clock.length > 0) {
      console.log('Sample:', JSON.stringify(clock[0], null, 2));
    }
  } catch (e) {
    console.error('❌ Error:', e.message);
    console.error('SQL:', e.sql);
  }
  process.exit(0);
}

test();

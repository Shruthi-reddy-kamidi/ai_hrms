import adminConnector from './admin-db-connector.js';

async function test() {
  try {
    console.log('Testing admin attendance...');
    const att = await adminConnector.getAttendance();
    console.log(`✅ Admin Attendance: ${att.length} records`);
    if (att.length > 0) {
      console.log('Sample:', JSON.stringify(att[0], null, 2));
    }

    console.log('\nTesting admin clock in/out...');
    const clock = await adminConnector.getClockInOut();
    console.log(`✅ Admin Clock: ${clock.length} records`);
    if (clock.length > 0) {
      console.log('Sample:', JSON.stringify(clock[0], null, 2));
    }

    console.log('\nTesting admin attendance statistics...');
    const stats = await adminConnector.getAttendanceStatistics('2025-11-13');
    console.log('✅ Admin Stats:', JSON.stringify(stats[0], null, 2));
  } catch (e) {
    console.error('❌ Error:', e.message);
    console.error('SQL:', e.sql);
  }
  process.exit(0);
}

test();
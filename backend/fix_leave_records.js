import pool from './db.js';

async function fixLeaveRecords() {
  try {
    console.log('Updating NULL emp_id records to ES012...');
    
    const [result] = await pool.execute(
      'UPDATE leave_history SET emp_id = ? WHERE emp_id IS NULL',
      ['ES012']
    );
    
    console.log(`Updated ${result.affectedRows} records`);
    
    // Verify the update
    const [records] = await pool.execute(
      'SELECT id, emp_id, leave_type, start_date, end_date, reason, status FROM leave_history WHERE emp_id = ? ORDER BY created_at DESC',
      ['ES012']
    );
    
    console.log('Records for ES012:');
    records.forEach(record => {
      console.log(`ID: ${record.id}, Type: ${record.leave_type}, Start: ${record.start_date}, Status: ${record.status}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error updating records:', error);
    process.exit(1);
  }
}

fixLeaveRecords();
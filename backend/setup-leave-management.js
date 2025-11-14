import pool from './db.js';
import fs from 'fs';
import path from 'path';

/**
 * Setup Leave Management Database Tables
 */
async function setupLeaveManagement() {
  try {
    console.log('Setting up leave management database...');
    
    // Read and execute the SQL file
    const sqlFile = path.join(process.cwd(), 'create-leave-table.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');
    
    await pool.execute(sql);
    console.log('✓ Leave history table created successfully');
    
    // Insert sample data if table is empty
    const [rows] = await pool.execute('SELECT COUNT(*) as count FROM leave_history');
    if (rows[0].count === 0) {
      console.log('Inserting sample leave data...');
      
      const sampleLeaves = [
        ['EMP001', 'annual', '2024-01-15', '2024-01-17', 'Family vacation', 'Approved'],
        ['EMP002', 'sick', '2024-01-20', '2024-01-22', 'Medical appointment', 'Pending'],
        ['EMP001', 'personal', '2024-02-01', '2024-02-01', 'Personal work', 'Rejected']
      ];
      
      for (const leave of sampleLeaves) {
        await pool.execute(
          'INSERT INTO leave_history (emp_id, leave_type, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?, ?)',
          leave
        );
      }
      
      console.log('✓ Sample leave data inserted');
    }
    
    console.log('Leave management setup completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('Error setting up leave management:', error);
    process.exit(1);
  }
}

setupLeaveManagement();
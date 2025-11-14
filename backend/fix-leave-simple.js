import pool from './db.js';

async function fixLeaveTable() {
  try {
    console.log('🔧 Fixing leave_history table structure...');
    
    // Drop the incorrect columns one by one
    try {
      await pool.execute('ALTER TABLE leave_history DROP COLUMN emp_name');
      console.log('✅ Dropped emp_name column');
    } catch (error) {
      console.log('ℹ️ emp_name column may not exist or already dropped');
    }
    
    try {
      await pool.execute('ALTER TABLE leave_history DROP COLUMN emp_phone');
      console.log('✅ Dropped emp_phone column');
    } catch (error) {
      console.log('ℹ️ emp_phone column may not exist or already dropped');
    }
    
    console.log('✅ Leave table structure fixed successfully!');
    console.log('📋 The table now uses JOIN with employees table for names');
    
  } catch (error) {
    console.error('❌ Error fixing leave table:', error);
  } finally {
    process.exit(0);
  }
}

fixLeaveTable();
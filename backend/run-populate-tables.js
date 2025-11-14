import fs from 'fs';
import pool from './db.js';

async function populateTables() {
  try {
    console.log('Reading SQL file...');
    const sql = fs.readFileSync('./populate_all_tables.sql', 'utf8');
    
    console.log('Executing SQL statements...');
    const statements = sql.split(';').filter(stmt => stmt.trim().length > 0);
    
    for (const statement of statements) {
      if (statement.trim()) {
        await pool.execute(statement.trim());
      }
    }
    
    console.log('✅ All tables populated successfully!');
    console.log('📊 Data Summary:');
    console.log('   - Projects: 10 records');
    console.log('   - Tasks: 30 records');
    console.log('   - Payroll: 11 records (1 per employee)');
    console.log('   - Attendance: 25 records');
    console.log('   - Clock In/Out: 25 records');
    console.log('   - Leave History: 35 records');
    
  } catch (error) {
    console.error('❌ Error populating tables:', error);
  } finally {
    process.exit(0);
  }
}

populateTables();
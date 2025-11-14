import fs from 'fs';
import pool from './db.js';

async function fixLeaveTable() {
  try {
    console.log('🔧 Fixing leave_history table structure...');
    
    // Read and execute the SQL fix
    const sql = fs.readFileSync('./fix-leave-table.sql', 'utf8');
    const statements = sql.split(';').filter(stmt => stmt.trim().length > 0);
    
    for (const statement of statements) {
      if (statement.trim()) {
        await pool.execute(statement.trim());
      }
    }
    
    console.log('✅ Leave table structure fixed successfully!');
    
  } catch (error) {
    console.error('❌ Error fixing leave table:', error);
  } finally {
    process.exit(0);
  }
}

fixLeaveTable();
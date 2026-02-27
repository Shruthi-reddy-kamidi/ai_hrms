import mysql from 'mysql2/promise';

async function checkDatabase() {
  const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Dheeraj24',
    database: 'hrms_system'
  });

  try {
    const conn = await pool.getConnection();
    
    console.log('\n===== TABLES IN hrms_system =====');
    const [tables] = await conn.execute(
      'SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = "hrms_system" ORDER BY TABLE_NAME'
    );
    tables.forEach(t => console.log(`  - ${t.TABLE_NAME}`));

    // Check columns for each critical table
    const criticalTables = ['leave_history', 'attendance', 'clockinout', 'payroll', 'tasks'];
    
    for (const tableName of criticalTables) {
      console.log(`\n===== COLUMNS IN ${tableName.toUpperCase()} =====`);
      try {
        const [columns] = await conn.execute(`DESCRIBE ${tableName}`);
        if (columns.length === 0) {
          console.log(`  ⚠️ Table "${tableName}" NOT FOUND in database`);
        } else {
          console.log(`  ✅ Table exists with ${columns.length} columns:`);
          columns.forEach(col => {
            console.log(`    - ${col.Field} (${col.Type})`);
          });
        }
      } catch (err) {
        console.log(`  ❌ Table "${tableName}" does NOT exist: ${err.message}`);
      }
    }

    conn.release();
  } catch(e) {
    console.error('Database Error:', e.message);
  } finally {
    await pool.end();
  }
}

checkDatabase();

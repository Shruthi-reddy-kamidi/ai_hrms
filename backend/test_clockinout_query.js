import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Dheeraj24',
  database: 'hrms_system',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function testQuery() {
  try {
    const connection = await pool.getConnection();
    
    // Test the exact query from the connector
    const sql = `
      SELECT 
        c.id,
        c.emp_id,
        e.emp_name,
        c.clock_in,
        c.clock_out,
        c.total_hours,
        c.date,
        c.status,
        c.created_at,
        c.updated_at
      FROM clockinout c
      LEFT JOIN employees e ON c.emp_id = e.emp_id
      ORDER BY c.created_at DESC
    `;
    
    console.log('Testing query:', sql);
    const [results] = await connection.execute(sql);
    console.log(`Query successful! Found ${results.length} records`);
    console.log('First 3 records:');
    console.table(results.slice(0, 3));
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Query failed:', error);
    process.exit(1);
  }
}

testQuery();
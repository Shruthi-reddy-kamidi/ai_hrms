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

async function testEndpoint() {
  try {
    const connection = await pool.getConnection();
    
    // Test with ES001
    console.log('\n=== Testing with ES001 ===');
    const [users1] = await connection.execute(
      'SELECT slno as id, name, email, emp_id, emp_role as role FROM users WHERE emp_id = ?',
      ['ES001']
    );
    console.log('Result:', users1);
    
    // Test with slno 4
    console.log('\n=== Testing with slno 4 ===');
    const [users2] = await connection.execute(
      'SELECT slno as id, name, email, emp_id, emp_role as role FROM users WHERE slno = ?',
      [4]
    );
    console.log('Result:', users2);
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testEndpoint();

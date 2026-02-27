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

async function testProfile() {
  try {
    const connection = await pool.getConnection();
    
    // Check if user 1 exists
    const [users] = await connection.execute(
      'SELECT slno as id, name, email, emp_id, photo, emp_role as role FROM users WHERE slno = ?',
      [1]
    );
    
    console.log('User 1:', users);
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testProfile();

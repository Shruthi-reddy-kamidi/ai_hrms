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
    
    // Check if user 12 exists
    const [users] = await connection.execute(
      'SELECT id, name, email, emp_role FROM users WHERE id = ?',
      [12]
    );
    
    console.log('User 12:', users);
    
    // List all users
    const [allUsers] = await connection.execute(
      'SELECT id, name, email, emp_role FROM users'
    );
    
    console.log('All users:', allUsers);
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testProfile();

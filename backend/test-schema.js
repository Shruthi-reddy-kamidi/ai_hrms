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

async function testSchema() {
  try {
    const connection = await pool.getConnection();
    
    // Check table structure
    const [columns] = await connection.execute(
      'DESCRIBE users'
    );
    
    console.log('Users table columns:');
    console.log(columns);
    
    // List all users
    const [allUsers] = await connection.execute(
      'SELECT * FROM users LIMIT 5'
    );
    
    console.log('\nAll users (first 5):');
    console.log(allUsers);
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testSchema();

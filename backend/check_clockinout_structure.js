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

async function checkClockInOutStructure() {
  try {
    const connection = await pool.getConnection();
    
    // Check table structure
    const [columns] = await connection.execute('DESCRIBE clockinout');
    console.log('ClockInOut table structure:');
    console.table(columns);
    
    // Check sample data
    const [data] = await connection.execute('SELECT * FROM clockinout LIMIT 5');
    console.log('\nSample data:');
    console.table(data);
    
    // Check total count
    const [count] = await connection.execute('SELECT COUNT(*) as total FROM clockinout');
    console.log(`\nTotal records: ${count[0].total}`);
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkClockInOutStructure();
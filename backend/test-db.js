import pool from './db.js';

async function testDatabase() {
  try {
    console.log('Testing database connection...');
    
    // Test connection
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    
    // Check if tables exist
    const [tables] = await connection.execute("SHOW TABLES");
    console.log('📋 Tables in database:', tables.map(t => Object.values(t)[0]));
    
    // Check users table
    try {
      const [users] = await connection.execute("SELECT * FROM users LIMIT 3");
      console.log('👥 Users table:', users.length, 'records');
    } catch (e) {
      console.log('❌ Users table not found');
    }
    
    // Check employees table
    try {
      const [employees] = await connection.execute("SELECT * FROM employees LIMIT 3");
      console.log('👨‍💼 Employees table:', employees.length, 'records');
    } catch (e) {
      console.log('❌ Employees table not found');
    }
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Database test failed:', error.message);
    process.exit(1);
  }
}

testDatabase();
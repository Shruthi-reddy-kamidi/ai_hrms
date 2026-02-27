import pool from './backend/db.js';

async function checkUserData() {
  try {
    console.log('=== Checking User Data ===');
    
    // Check users table
    console.log('\n1. Users table:');
    const [users] = await pool.execute('SELECT slno, name, email, emp_id, emp_role FROM users LIMIT 5');
    console.log('Users found:', users);
    
    // Check employees table
    console.log('\n2. Employees table:');
    const [employees] = await pool.execute('SELECT emp_id, emp_name, emp_email, emp_role, login_email FROM employees LIMIT 5');
    console.log('Employees found:', employees);
    
    // Check specific user with ID 1
    console.log('\n3. User with ID 1:');
    const [user1] = await pool.execute('SELECT * FROM users WHERE slno = 1');
    console.log('User 1:', user1);
    
    // Check ES012 user
    console.log('\n4. ES012 user:');
    const [es012] = await pool.execute('SELECT * FROM users WHERE emp_id = "ES012"');
    console.log('ES012 user:', es012);
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkUserData();
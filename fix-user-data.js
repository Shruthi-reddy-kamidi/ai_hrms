import pool from './backend/db.js';

async function fixUserData() {
  try {
    console.log('=== Fixing User Data for ES012 ===');
    
    // Update the user with ID 1 (ES012) to have the correct name "Rohit"
    console.log('1. Updating user name to "Rohit"...');
    const [updateResult] = await pool.execute(
      'UPDATE users SET name = ? WHERE slno = 1 AND emp_id = "ES012"',
      ['Rohit']
    );
    console.log('Update result:', updateResult);
    
    // Verify the update
    console.log('2. Verifying the update...');
    const [user] = await pool.execute('SELECT slno, name, email, emp_id, emp_role FROM users WHERE slno = 1');
    console.log('Updated user:', user[0]);
    
    // Also update the employees table to match
    console.log('3. Updating employees table...');
    const [empUpdate] = await pool.execute(
      'UPDATE employees SET emp_name = ? WHERE emp_id = "emp001" AND login_email = "employee@demo.com"',
      ['Rohit']
    );
    console.log('Employee update result:', empUpdate);
    
    // Verify employees table
    const [emp] = await pool.execute('SELECT * FROM employees WHERE login_email = "employee@demo.com"');
    console.log('Updated employee:', emp[0]);
    
    await pool.end();
    console.log('\n✅ User data fixed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixUserData();
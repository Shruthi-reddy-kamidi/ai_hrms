import pool from './backend/db.js';

async function fixES012Rohit() {
  try {
    console.log('=== Fixing ES012 (Rohit) User Data ===');
    
    // Update the user with emp_id ES012 to have name "Rohit"
    console.log('1. Updating ES012 user name to "Rohit"...');
    const [updateResult] = await pool.execute(
      'UPDATE users SET name = ? WHERE emp_id = "ES012"',
      ['Rohit']
    );
    console.log('Update result:', updateResult);
    
    // Verify the update
    console.log('2. Verifying ES012 user...');
    const [user] = await pool.execute('SELECT slno, name, email, emp_id, emp_role FROM users WHERE emp_id = "ES012"');
    console.log('ES012 user:', user[0]);
    
    await pool.end();
    console.log('\n✅ ES012 (Rohit) data fixed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixES012Rohit();
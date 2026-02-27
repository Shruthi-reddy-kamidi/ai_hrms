import pool from './backend/db.js';
import employeeConnector from './backend/employee-db-connector.js';

async function testProfileUpdate() {
  try {
    console.log('=== Testing Profile Update for ES012 (Rohit) ===');
    
    // Test getting profile first
    console.log('1. Getting profile for user ID 1...');
    const profile = await employeeConnector.getUserProfile('1');
    console.log('Profile retrieved:', profile);
    
    // Test updating profile
    console.log('\n2. Testing profile update...');
    const updateData = {
      name: 'Rohit Kumar',
      email: 'rohit@demo.com',
      role: 'Employee'
    };
    
    console.log('Update data:', updateData);
    const result = await employeeConnector.updateUserProfile('1', updateData);
    console.log('Update result:', result);
    
    // Verify the update
    console.log('\n3. Verifying update...');
    const updatedProfile = await employeeConnector.getUserProfile('1');
    console.log('Updated profile:', updatedProfile);
    
    await pool.end();
    console.log('\n✅ Profile update test completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during profile update test:', error);
    console.error('Error stack:', error.stack);
    process.exit(1);
  }
}

testProfileUpdate();
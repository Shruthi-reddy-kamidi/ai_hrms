// test-account-settings.js - Test account settings flow
const axios = require('axios');

async function testAccountSettingsFlow() {
  try {
    console.log('Testing Account Settings Flow\n');
    console.log('=' .repeat(50));
    
    // Test 1: Get profile for employee 1
    console.log('\n1. Testing GET /api/employee/profile/1');
    try {
      const getResponse = await axios.get('http://localhost:3001/api/employee/profile/1');
      console.log('✓ Success - Got profile:');
      console.log('  Name:', getResponse.data.data.name);
      console.log('  Email:', getResponse.data.data.email);
      console.log('  ID:', getResponse.data.data.id);
      console.log('  Role:', getResponse.data.data.role);
    } catch (err) {
      console.log('✗ Failed:', err.response?.data || err.message);
    }
    
    // Test 2: Get profile using emp_id (ES001)
    console.log('\n2. Testing GET /api/employee/profile/ES001');
    try {
      const getResponse = await axios.get('http://localhost:3001/api/employee/profile/ES001');
      console.log('✓ Success - Got profile:');
      console.log('  Name:', getResponse.data.data.name);
      console.log('  Email:', getResponse.data.data.email);
      console.log('  ID:', getResponse.data.data.id);
      console.log('  Role:', getResponse.data.data.role);
    } catch (err) {
      console.log('✗ Failed:', err.response?.data || err.message);
    }
    
    // Test 3: Update profile for employee 1
    console.log('\n3. Testing PUT /api/employee/profile/1');
    try {
      const updateResponse = await axios.put('http://localhost:3001/api/employee/profile/1', {
        name: 'John Employee Updated',
        email: 'john.employee@test.com',
        role: 'Employee'
      });
      console.log('✓ Success - Profile updated');
    } catch (err) {
      console.log('✗ Failed:', err.response?.data || err.message);
    }
    
    // Test 4: Verify update
    console.log('\n4. Verifying update - GET /api/employee/profile/1');
    try {
      const getResponse = await axios.get('http://localhost:3001/api/employee/profile/1');
      console.log('✓ Success - Updated profile:');
      console.log('  Name:', getResponse.data.data.name);
      console.log('  Email:', getResponse.data.data.email);
    } catch (err) {
      console.log('✗ Failed:', err.response?.data || err.message);
    }
    
    console.log('\n' + '='.repeat(50));
    console.log('Account Settings API tests complete!\n');
  } catch (error) {
    console.error('Test suite error:', error);
  }
}

testAccountSettingsFlow();

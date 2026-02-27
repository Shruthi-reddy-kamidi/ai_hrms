import axios from 'axios';

async function testAPIEndpoint() {
  try {
    console.log('=== Testing API Endpoint ===');
    
    // Test GET profile
    console.log('1. Testing GET /api/employee/profile/1');
    const getResponse = await axios.get('http://localhost:3001/api/employee/profile/1');
    console.log('✓ GET Response:', getResponse.data);
    
    // Test PUT profile update
    console.log('2. Testing PUT /api/employee/profile/1');
    const updateData = {
      name: 'API Test Update',
      email: 'apitest@demo.com',
      role: 'Employee'
    };
    
    console.log('Update data:', updateData);
    const putResponse = await axios.put('http://localhost:3001/api/employee/profile/1', updateData);
    console.log('✓ PUT Response:', putResponse.data);
    
    console.log('=== API tests passed ===');
    
  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    console.error('Full error:', error);
  }
}

testAPIEndpoint();
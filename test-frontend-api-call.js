import axios from 'axios';

async function testFrontendAPICall() {
  try {
    console.log('=== Testing Frontend API Call ===');
    
    // Simulate the exact data that frontend sends
    const updateData = {
      name: 'Rohit Kumar',
      email: 'rohit@demo.com',
      role: 'Employee'
    };
    
    console.log('1. Making PUT request to /api/employee/profile/1');
    console.log('Data being sent:', updateData);
    
    const response = await axios.put('http://localhost:3001/api/employee/profile/1', updateData);
    
    console.log('2. Response received:');
    console.log('Status:', response.status);
    console.log('Data:', response.data);
    
    console.log('\n✅ API call successful!');
  } catch (error) {
    console.error('❌ API call failed:');
    console.error('Status:', error.response?.status);
    console.error('Status Text:', error.response?.statusText);
    console.error('Error Data:', error.response?.data);
    console.error('Error Message:', error.message);
    
    if (error.response?.data?.details) {
      console.error('Error Details:', error.response.data.details);
    }
  }
}

testFrontendAPICall();
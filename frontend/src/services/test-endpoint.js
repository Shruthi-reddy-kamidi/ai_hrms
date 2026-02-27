import axios from 'axios';

async function test() {
  try {
    console.log('Testing with ES001');
    const response = await axios.get('http://localhost:3001/api/employee/profile/ES001');
    console.log('Response status:', response.status);
    console.log('Response data:', response.data);
    console.log('Response data.data:', response.data.data);
  } catch (error) {
    console.error('Error:', error.message);
    console.error('Status:', error.response?.status);
    console.error('Data:', error.response?.data);
  }
}

test();

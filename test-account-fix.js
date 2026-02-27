// Test script to verify account settings fix
const axios = require('axios');

const API_BASE = 'http://localhost:3001/api';

async function testLogin() {
  try {
    console.log('Testing login...');
    const response = await axios.post(`${API_BASE}/auth/login`, {
      email: 'employee@demo.com',
      password: 'emp123'
    });
    console.log('Login response:', response.data);
    return response.data.user;
  } catch (error) {
    console.error('Login failed:', error.response?.data || error.message);
    return null;
  }
}

async function testGetProfile(empId) {
  try {
    console.log(`\nTesting get profile for ${empId}...`);
    const response = await axios.get(`${API_BASE}/employee/profile/${empId}`);
    console.log('Profile response:', response.data);
    return response.data.data;
  } catch (error) {
    console.error('Get profile failed:', error.response?.data || error.message);
    return null;
  }
}

async function testUpdateProfile(empId) {
  try {
    console.log(`\nTesting update profile for ${empId}...`);
    const response = await axios.put(`${API_BASE}/employee/profile/${empId}`, {
      name: 'Updated Test Name',
      email: 'updated@test.com',
      role: 'Employee'
    });
    console.log('Update response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Update profile failed:', error.response?.data || error.message);
    return null;
  }
}

async function runTests() {
  console.log('=== Account Settings Fix Test ===\n');
  
  // Test login
  const user = await testLogin();
  if (!user) {
    console.log('Login failed, cannot continue tests');
    return;
  }
  
  // Test get profile
  const profile = await testGetProfile(user.emp_id);
  if (!profile) {
    console.log('Get profile failed');
    return;
  }
  
  // Test update profile
  const updateResult = await testUpdateProfile(user.emp_id);
  if (updateResult) {
    console.log('\n✅ All tests passed! Account settings should work now.');
  } else {
    console.log('\n❌ Update test failed');
  }
}

runTests().catch(console.error);
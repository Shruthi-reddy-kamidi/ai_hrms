import express from 'express';
import employeeAPI from './employee-api.js';

const app = express();
app.use(express.json());
app.use('/api/employee', employeeAPI);

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Test server running on http://localhost:${PORT}`);
  console.log('Testing employee API routes...');
});

// Test the routes
setTimeout(async () => {
  try {
    const response = await fetch('http://localhost:3002/api/employee/test');
    const data = await response.json();
    console.log('Test route response:', data);
    
    // Test leave route
    const leaveResponse = await fetch('http://localhost:3002/api/employee/leaves/1');
    console.log('Leave route status:', leaveResponse.status);
    
    process.exit(0);
  } catch (error) {
    console.error('Test failed:', error);
    process.exit(1);
  }
}, 1000);
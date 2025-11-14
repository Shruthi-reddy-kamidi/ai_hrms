import express from 'express';
import adminConnector from './admin-db-connector.js';

const router = express.Router();

console.log('Simple admin router created');

// Test route
router.get('/test', (req, res) => {
  console.log('Simple admin test route called');
  res.json({ message: 'Simple Admin API is working!' });
});

// Get employees
router.get('/employees', async (req, res) => {
  console.log('Simple admin employees route called');
  try {
    const employees = await adminConnector.getEmployees();
    res.json({
      success: true,
      data: employees,
      message: 'Employees fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch employees'
    });
  }
});

export default router;
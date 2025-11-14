import express from 'express';
import employeeConnector from './employee-db-connector.js';

const router = express.Router();

/**
 * Employee API Routes
 * All endpoints for Employee dashboard management
 */

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Employee API is working!', timestamp: new Date() });
});

// ==================== LEAVE MANAGEMENT ====================

/**
 * GET /api/employee/leaves/:empId
 * Fetch employee's leave history
 */
router.get('/leaves/:empId', async (req, res) => {
  try {
    const { empId } = req.params;
    console.log('Fetching leaves for employee ID:', empId);
    const leaves = await employeeConnector.getEmployeeLeaves(empId);
    console.log('Found leaves:', leaves.length);
    res.json(leaves);
  } catch (error) {
    console.error('Error fetching employee leaves:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch leaves'
    });
  }
});

/**
 * POST /api/employee/leaves
 * Submit a new leave request
 */
router.post('/leaves', async (req, res) => {
  try {
    console.log('Submitting leave request:', req.body);
    const result = await employeeConnector.submitLeaveRequest(req.body);
    console.log('Leave request submitted successfully:', result);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Leave request submitted successfully'
    });
  } catch (error) {
    console.error('Error submitting leave request:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to submit leave request'
    });
  }
});

export default router;
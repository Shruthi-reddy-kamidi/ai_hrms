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

// ==================== PROFILE MANAGEMENT ====================

/**
 * GET /api/employee/profile/:userId
 * Fetch employee's profile information
 */
router.get('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    console.log('Fetching profile for user ID:', userId);
    const profile = await employeeConnector.getUserProfile(userId);
    res.json({ data: profile });
  } catch (error) {
    console.error('Error fetching employee profile:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch profile'
    });
  }
});

/**
 * PUT /api/employee/profile/:userId
 * Update employee's profile information
 */
router.put('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const profileData = req.body;
    console.log('Updating profile for user ID:', userId);
    console.log('Profile data received (keys):', Object.keys(profileData));
    console.log('Profile data (without photo):', { ...profileData, photo: profileData.photo ? `[PHOTO_DATA_${profileData.photo.length}_CHARS]` : undefined });
    
    // Check for potential data issues
    if (profileData.photo && profileData.photo.length > 10000000) {
      console.warn('Photo data is very large:', profileData.photo.length, 'characters');
    }
    
    // Validate required fields
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }
    
    // Validate profile data
    if (!profileData || Object.keys(profileData).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Profile data is required'
      });
    }
    
    const result = await employeeConnector.updateUserProfile(userId, profileData);
    console.log('Update result:', result);
    
    res.json({ 
      success: true, 
      data: result,
      message: 'Profile updated successfully' 
    });
  } catch (error) {
    console.error('❌ Error updating employee profile:', error.message);
    console.error('Error stack:', error.stack);
    console.error('Error code:', error.code);
    console.error('Error errno:', error.errno);
    
    // Send more specific error messages
    let errorMessage = 'Failed to update profile';
    let statusCode = 500;
    
    if (error.message.includes('not found')) {
      errorMessage = 'User not found';
      statusCode = 404;
    } else if (error.message.includes('No fields to update')) {
      errorMessage = 'No valid fields provided for update';
      statusCode = 400;
    } else if (error.code === 'ER_DATA_TOO_LONG') {
      errorMessage = 'Data too long for database field';
      statusCode = 400;
    }
    
    res.status(statusCode).json({
      success: false,
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? {
        stack: error.stack,
        code: error.code,
        errno: error.errno,
        sqlMessage: error.sqlMessage
      } : undefined
    });
  }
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
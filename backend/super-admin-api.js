import express from 'express';
import superAdminConnector from './super-admin-db-connector.js';

const router = express.Router();

/**
 * Super Admin API Routes
 * All endpoints for Super Admin dashboard management
 */

// ==================== EMPLOYEE MANAGEMENT ====================

/**
 * GET /api/super-admin/employees
 * Fetch all employees
 */
router.get('/employees', async (req, res) => {
  try {
    const employees = await superAdminConnector.getEmployees();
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

/**
 * GET /api/super-admin/employees/:id
 * Fetch a single employee by ID
 */
router.get('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await superAdminConnector.getEmployeeById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        error: 'Employee not found'
      });
    }
    res.json({
      success: true,
      data: employee,
      message: 'Employee fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching employee:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch employee'
    });
  }
});

/**
 * POST /api/super-admin/employees
 * Create a new employee
 */
router.post('/employees', async (req, res) => {
  try {
    const result = await superAdminConnector.createEmployee(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Employee created successfully'
    });
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create employee'
    });
  }
});

/**
 * PUT /api/super-admin/employees/:id
 * Update an employee
 */
router.put('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.updateEmployee(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Employee updated successfully'
    });
  } catch (error) {
    console.error('Error updating employee:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update employee'
    });
  }
});

/**
 * DELETE /api/super-admin/employees/:id
 * Delete an employee
 */
router.delete('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deleteEmployee(id);
    res.json({
      success: true,
      data: result,
      message: 'Employee deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting employee:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete employee'
    });
  }
});

// ==================== LEAVE MANAGEMENT ====================

/**
 * GET /api/super-admin/leave-history
 * Fetch all leave records or by employee ID
 */
router.get('/leave-history', async (req, res) => {
  try {
    const { employeeId } = req.query;
    const leaves = await superAdminConnector.getLeaveHistory(employeeId);
    res.json({
      success: true,
      data: leaves,
      message: 'Leave history fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching leave history:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch leave history'
    });
  }
});

/**
 * POST /api/super-admin/leave-history
 * Create a leave record
 */
router.post('/leave-history', async (req, res) => {
  try {
    const result = await superAdminConnector.createLeave(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Leave record created successfully'
    });
  } catch (error) {
    console.error('Error creating leave record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create leave record'
    });
  }
});

/**
 * PUT /api/super-admin/leave-history/:id
 * Update a leave record
 */
router.put('/leave-history/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.updateLeave(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Leave record updated successfully'
    });
  } catch (error) {
    console.error('Error updating leave record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update leave record'
    });
  }
});

/**
 * DELETE /api/super-admin/leave-history/:id
 * Delete a leave record
 */
router.delete('/leave-history/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deleteLeave(id);
    res.json({
      success: true,
      data: result,
      message: 'Leave record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting leave record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete leave record'
    });
  }
});

// ==================== PAYROLL MANAGEMENT ====================

/**
 * GET /api/super-admin/payroll
 * Fetch all payroll records or by employee ID
 */
router.get('/payroll', async (req, res) => {
  try {
    const { employeeId } = req.query;
    const payroll = await superAdminConnector.getPayroll(employeeId);
    res.json({
      success: true,
      data: payroll,
      message: 'Payroll data fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching payroll:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch payroll'
    });
  }
});

/**
 * POST /api/super-admin/payroll
 * Create a payroll record
 */
router.post('/payroll', async (req, res) => {
  try {
    console.log('=== PAYROLL CREATE REQUEST ===');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const result = await superAdminConnector.createPayroll(req.body);
    
    console.log('Payroll created successfully, result:', result);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Payroll record created successfully'
    });
  } catch (error) {
    console.error('=== ERROR CREATING PAYROLL ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    console.error('Error object:', error);
    
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create payroll record',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * PUT /api/super-admin/payroll/:id
 * Update a payroll record
 */
router.put('/payroll/:id', async (req, res) => {
  try {
    console.log('=== PAYROLL UPDATE REQUEST ===');
    console.log('Payroll ID:', req.params.id);
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const { id } = req.params;
    const result = await superAdminConnector.updatePayroll(id, req.body);
    
    console.log('Payroll updated successfully');
    res.json({
      success: true,
      data: result,
      message: 'Payroll record updated successfully'
    });
  } catch (error) {
    console.error('=== ERROR UPDATING PAYROLL ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update payroll record',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * DELETE /api/super-admin/payroll/:id
 * Delete a payroll record
 */
router.delete('/payroll/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deletePayroll(id);
    res.json({
      success: true,
      data: result,
      message: 'Payroll record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting payroll record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete payroll record'
    });
  }
});

// ==================== PROJECT MANAGEMENT ====================

/**
 * GET /api/super-admin/projects
 * Fetch all projects
 */
router.get('/projects', async (req, res) => {
  try {
    const projects = await superAdminConnector.getProjects();
    res.json({
      success: true,
      data: projects,
      message: 'Projects fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch projects'
    });
  }
});

/**
 * GET /api/super-admin/projects/:id
 * Fetch a single project
 */
router.get('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const project = await superAdminConnector.getProjectById(id);
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }
    res.json({
      success: true,
      data: project,
      message: 'Project fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch project'
    });
  }
});

/**
 * POST /api/super-admin/projects
 * Create a new project
 */
router.post('/projects', async (req, res) => {
  try {
    const result = await superAdminConnector.createProject(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Project created successfully'
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create project'
    });
  }
});

/**
 * PUT /api/super-admin/projects/:id
 * Update a project
 */
router.put('/projects/:id', async (req, res) => {
  try {
    console.log('=== PROJECT UPDATE REQUEST ===');
    console.log('Project ID:', req.params.id);
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const { id } = req.params;
    const result = await superAdminConnector.updateProject(id, req.body);
    
    console.log('Project updated successfully');
    res.json({
      success: true,
      data: result,
      message: 'Project updated successfully'
    });
  } catch (error) {
    console.error('=== ERROR UPDATING PROJECT ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update project',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * DELETE /api/super-admin/projects/:id
 * Delete a project
 */
router.delete('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deleteProject(id);
    res.json({
      success: true,
      data: result,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete project'
    });
  }
});

// ==================== TASK MANAGEMENT ====================

/**
 * GET /api/super-admin/tasks
 * Fetch all tasks or by project ID
 */
router.get('/tasks', async (req, res) => {
  try {
    const { projectId } = req.query;
    const tasks = await superAdminConnector.getTasks(projectId);
    res.json({
      success: true,
      data: tasks,
      message: 'Tasks fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch tasks'
    });
  }
});

/**
 * POST /api/super-admin/tasks
 * Create a task
 */
router.post('/tasks', async (req, res) => {
  try {
    console.log('=== TASK CREATE REQUEST ===');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const result = await superAdminConnector.createTask(req.body);
    
    console.log('Task created successfully');
    res.status(201).json({
      success: true,
      data: result,
      message: 'Task created successfully'
    });
  } catch (error) {
    console.error('=== ERROR CREATING TASK ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create task',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * PUT /api/super-admin/tasks/:id
 * Update a task
 */
router.put('/tasks/:id', async (req, res) => {
  try {
    console.log('=== TASK UPDATE REQUEST ===');
    console.log('Task ID:', req.params.id);
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const { id } = req.params;
    const result = await superAdminConnector.updateTask(id, req.body);
    
    console.log('Task updated successfully');
    res.json({
      success: true,
      data: result,
      message: 'Task updated successfully'
    });
  } catch (error) {
    console.error('=== ERROR UPDATING TASK ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update task',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * DELETE /api/super-admin/tasks/:id
 * Delete a task
 */
router.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deleteTask(id);
    res.json({
      success: true,
      data: result,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete task'
    });
  }
});

// ==================== ATTENDANCE MANAGEMENT ====================

/**
 * GET /api/super-admin/attendance
 * Fetch all attendance records or by employee ID
 */
router.get('/attendance', async (req, res) => {
  try {
    const { employeeId } = req.query;
    const attendance = await superAdminConnector.getAttendance(employeeId);
    res.json({
      success: true,
      data: attendance,
      message: 'Attendance data fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch attendance'
    });
  }
});

/**
 * POST /api/super-admin/attendance
 * Create an attendance record
 */
router.post('/attendance', async (req, res) => {
  try {
    const result = await superAdminConnector.createAttendance(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Attendance record created successfully'
    });
  } catch (error) {
    console.error('Error creating attendance record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create attendance record'
    });
  }
});

/**
 * PUT /api/super-admin/attendance/:id
 * Update an attendance record
 */
router.put('/attendance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.updateAttendance(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Attendance record updated successfully'
    });
  } catch (error) {
    console.error('Error updating attendance record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update attendance record'
    });
  }
});

/**
 * DELETE /api/super-admin/attendance/:id
 * Delete an attendance record
 */
router.delete('/attendance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deleteAttendance(id);
    res.json({
      success: true,
      data: result,
      message: 'Attendance record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting attendance record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete attendance record'
    });
  }
});

// ==================== CLOCK IN/OUT MANAGEMENT ====================

/**
 * GET /api/super-admin/clockinout
 * Fetch all clock in/out records or by employee ID
 */
router.get('/clockinout', async (req, res) => {
  try {
    const { employeeId } = req.query;
    const clockInOut = await superAdminConnector.getClockInOut(employeeId);
    res.json({
      success: true,
      data: clockInOut,
      message: 'Clock in/out data fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching clock in/out data:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch clock in/out data'
    });
  }
});

/**
 * POST /api/super-admin/clockinout
 * Create a clock in/out record
 */
router.post('/clockinout', async (req, res) => {
  try {
    const result = await superAdminConnector.createClockInOut(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Clock in/out record created successfully'
    });
  } catch (error) {
    console.error('Error creating clock in/out record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create clock in/out record'
    });
  }
});

/**
 * PUT /api/super-admin/clockinout/:id
 * Update a clock in/out record
 */
router.put('/clockinout/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.updateClockInOut(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Clock in/out record updated successfully'
    });
  } catch (error) {
    console.error('Error updating clock in/out record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update clock in/out record'
    });
  }
});

/**
 * DELETE /api/super-admin/clockinout/:id
 * Delete a clock in/out record
 */
router.delete('/clockinout/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await superAdminConnector.deleteClockInOut(id);
    res.json({
      success: true,
      data: result,
      message: 'Clock in/out record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting clock in/out record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete clock in/out record'
    });
  }
});

/**
 * GET /api/super-admin/clockinout/date/:date
 * Fetch clock in/out records for a specific date
 */
router.get('/clockinout/date/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const clockInOut = await superAdminConnector.getClockInOutByDate(date);
    res.json({
      success: true,
      data: clockInOut,
      message: 'Clock in/out data fetched for date'
    });
  } catch (error) {
    console.error('Error fetching clock in/out data by date:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch clock in/out data'
    });
  }
});

/**
 * GET /api/super-admin/clockinout/range
 * Fetch clock in/out records for a date range
 * Query params: startDate, endDate
 */
router.get('/clockinout/range', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'startDate and endDate parameters are required'
      });
    }
    const clockInOut = await superAdminConnector.getClockInOutByDateRange(startDate, endDate);
    res.json({
      success: true,
      data: clockInOut,
      message: 'Clock in/out data fetched for date range'
    });
  } catch (error) {
    console.error('Error fetching clock in/out data by date range:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch clock in/out data'
    });
  }
});

/**
 * GET /api/super-admin/attendance-statistics
 * Get attendance statistics for a specific date
 * Query params: date (optional, defaults to today)
 */
router.get('/attendance-statistics', async (req, res) => {
  try {
    const { date } = req.query;
    const dateToUse = date || new Date().toISOString().split('T')[0];
    const stats = await superAdminConnector.getAttendanceStatistics(dateToUse);
    const statsData = stats[0] || { totalEmployees: 0, presentCount: 0, absentCount: 0, averageHours: 0 };
    
    // Ensure numeric values
    const formattedStats = {
      totalEmployees: parseInt(statsData.totalEmployees) || 0,
      presentCount: parseInt(statsData.presentCount) || 0,
      absentCount: parseInt(statsData.absentCount) || 0,
      averageHours: parseFloat(statsData.averageHours) || 0
    };
    
    res.json({
      success: true,
      data: formattedStats,
      message: 'Attendance statistics fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching attendance statistics:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch attendance statistics'
    });
  }
});

/**
 * GET /api/super-admin/attendance-statistics/range
 * Get attendance statistics for a date range
 * Query params: startDate, endDate
 */
router.get('/attendance-statistics/range', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'startDate and endDate parameters are required'
      });
    }
    const stats = await superAdminConnector.getAttendanceStatisticsByDateRange(startDate, endDate);
    
    // Ensure numeric values for each day
    const formattedStats = stats.map(stat => ({
      date: stat.date,
      totalEmployees: parseInt(stat.totalEmployees) || 0,
      presentCount: parseInt(stat.presentCount) || 0,
      absentCount: parseInt(stat.absentCount) || 0,
      averageHours: parseFloat(stat.averageHours) || 0
    }));
    
    res.json({
      success: true,
      data: formattedStats,
      message: 'Attendance statistics fetched for date range'
    });
  } catch (error) {
    console.error('Error fetching attendance statistics:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch attendance statistics'
    });
  }
});

/**
 * GET /api/super-admin/clockinout/today
 * Fetch today's clock in/out records
 */
router.get('/clockinout/today', async (req, res) => {
  try {
    const clockInOut = await superAdminConnector.getTodayClockInOut();
    res.json({
      success: true,
      data: clockInOut,
      message: 'Today clock in/out data fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching today clock in/out data:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch today clock in/out data'
    });
  }
});

export default router;

import express from 'express';
import adminConnector from './admin-db-connector.js';

const router = express.Router();

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Admin API is working!' });
});

// ==================== EMPLOYEE MANAGEMENT ====================

router.get('/employees', async (req, res) => {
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

router.get('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await adminConnector.getEmployeeById(id);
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

router.post('/employees', async (req, res) => {
  try {
    const result = await adminConnector.createEmployee(req.body);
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

router.put('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.updateEmployee(id, req.body);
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

router.delete('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.deleteEmployee(id);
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

// ==================== ATTENDANCE ====================

router.get('/attendance', async (req, res) => {
  try {
    const { employeeId } = req.query;
    const attendance = await adminConnector.getAttendance(employeeId);
    res.json({
      success: true,
      data: attendance,
      message: 'Attendance records fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch attendance'
    });
  }
});

router.get('/attendance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const record = await adminConnector.getAttendanceById(id);
    if (!record) {
      return res.status(404).json({
        success: false,
        error: 'Attendance record not found'
      });
    }
    res.json({
      success: true,
      data: record,
      message: 'Attendance record fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching attendance record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch attendance record'
    });
  }
});

router.post('/attendance', async (req, res) => {
  try {
    const result = await adminConnector.createAttendance(req.body);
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

router.put('/attendance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.updateAttendance(id, req.body);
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

router.delete('/attendance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.deleteAttendance(id);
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

// ==================== LEAVE HISTORY ====================

/**
 * GET /api/admin/leave
 * Get all leave records
 */
router.get('/leave', async (req, res) => {
  try {
    const { emp_id } = req.query;
    const leaves = await adminConnector.getLeaveHistory(emp_id);
    res.json({
      success: true,
      data: leaves,
      message: 'Leave records fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching leave records:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch leave records'
    });
  }
});

/**
 * GET /api/admin/leave/:id
 * Get leave by ID
 */
router.get('/leave/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await adminConnector.getLeaveById(id);
    if (!leave) {
      return res.status(404).json({
        success: false,
        error: 'Leave record not found'
      });
    }
    res.json({
      success: true,
      data: leave,
      message: 'Leave record fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching leave record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch leave record'
    });
  }
});

/**
 * POST /api/admin/leave
 * Create leave record
 */
router.post('/leave', async (req, res) => {
  try {
    const result = await adminConnector.createLeave(req.body);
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
 * PUT /api/admin/leave/:id
 * Update leave record
 */
router.put('/leave/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.updateLeave(id, req.body);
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
 * DELETE /api/admin/leave/:id
 * Delete leave record
 */
router.delete('/leave/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await adminConnector.deleteLeave(id);
    res.json({
      success: true,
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

// ==================== PAYROLL ====================

/**
 * GET /api/admin/payroll
 * Get all payroll records
 */
router.get('/payroll', async (req, res) => {
  try {
    const { emp_id } = req.query;
    const payroll = await adminConnector.getPayroll(emp_id);
    res.json({
      success: true,
      data: payroll,
      message: 'Payroll records fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching payroll records:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch payroll records'
    });
  }
});

/**
 * GET /api/admin/payroll/:id
 * Get payroll by ID
 */
router.get('/payroll/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const payroll = await adminConnector.getPayrollById(id);
    if (!payroll) {
      return res.status(404).json({
        success: false,
        error: 'Payroll record not found'
      });
    }
    res.json({
      success: true,
      data: payroll,
      message: 'Payroll record fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching payroll record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch payroll record'
    });
  }
});

/**
 * POST /api/admin/payroll
 * Create payroll record
 */
router.post('/payroll', async (req, res) => {
  try {
    const result = await adminConnector.createPayroll(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Payroll record created successfully'
    });
  } catch (error) {
    console.error('Error creating payroll record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create payroll record'
    });
  }
});

/**
 * PUT /api/admin/payroll/:id
 * Update payroll record
 */
router.put('/payroll/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.updatePayroll(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Payroll record updated successfully'
    });
  } catch (error) {
    console.error('Error updating payroll record:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update payroll record'
    });
  }
});

/**
 * DELETE /api/admin/payroll/:id
 * Delete payroll record
 */
router.delete('/payroll/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await adminConnector.deletePayroll(id);
    res.json({
      success: true,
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

// ==================== TASKS ====================

/**
 * GET /api/admin/tasks
 * Get all tasks
 */
router.get('/tasks', async (req, res) => {
  try {
    const { project_id } = req.query;
    const tasks = await adminConnector.getTasks(project_id);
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
 * GET /api/admin/tasks/:id
 * Get task by ID
 */
router.get('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const task = await adminConnector.getTaskById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }
    res.json({
      success: true,
      data: task,
      message: 'Task fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch task'
    });
  }
});

/**
 * POST /api/admin/tasks
 * Create task
 */
router.post('/tasks', async (req, res) => {
  try {
    const result = await adminConnector.createTask(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Task created successfully'
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create task'
    });
  }
});

/**
 * PUT /api/admin/tasks/:id
 * Update task
 */
router.put('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.updateTask(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Task updated successfully'
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update task'
    });
  }
});

/**
 * DELETE /api/admin/tasks/:id
 * Delete task
 */
router.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await adminConnector.deleteTask(id);
    res.json({
      success: true,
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

// ==================== CLOCK IN/OUT MANAGEMENT ====================

/**
 * GET /api/admin/clockinout
 * Get all clock in/out records or by employee ID
 */
router.get('/clockinout', async (req, res) => {
  try {
    const { employeeId } = req.query;
    const clockInOut = await adminConnector.getClockInOut(employeeId);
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
 * GET /api/admin/clockinout/date/:date
 * Fetch clock in/out records for a specific date
 */
router.get('/clockinout/date/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const clockInOut = await adminConnector.getClockInOutByDate(date);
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
 * GET /api/admin/attendance-statistics
 * Get attendance statistics for a specific date
 */
router.get('/attendance-statistics', async (req, res) => {
  try {
    const { date } = req.query;
    const dateToUse = date || new Date().toISOString().split('T')[0];
    const stats = await adminConnector.getAttendanceStatistics(dateToUse);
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

// ==================== PROJECTS ====================

/**
 * GET /api/admin/projects
 * Get all projects
 */
router.get('/projects', async (req, res) => {
  try {
    const projects = await adminConnector.getProjects();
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
 * GET /api/admin/projects/:id
 * Get project by ID
 */
router.get('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const project = await adminConnector.getProjectById(id);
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
 * POST /api/admin/projects
 * Create project
 */
router.post('/projects', async (req, res) => {
  try {
    const result = await adminConnector.createProject(req.body);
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
 * PUT /api/admin/projects/:id
 * Update project
 */
router.put('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await adminConnector.updateProject(id, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Project updated successfully'
    });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update project'
    });
  }
});

/**
 * DELETE /api/admin/projects/:id
 * Delete project
 */
router.delete('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await adminConnector.deleteProject(id);
    res.json({
      success: true,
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

export default router;
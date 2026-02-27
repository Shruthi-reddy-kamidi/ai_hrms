import pool from './db.js';

/**
 * Super Admin Database Connector
 * Handles all database operations for Super Admin dashboard
 */
class SuperAdminDBConnector {
  /**
   * Execute a query with error handling
   */
  async query(sql, values = []) {
    try {
      const [results] = await pool.execute(sql, values);
      return results;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }

  // ==================== EMPLOYEE MANAGEMENT ====================
  
  /**
   * Get all employees
   */
  async getEmployees() {
    const sql = `
      SELECT 
        emp_id as id,
        emp_name as name,
        emp_email as email,
        emp_phone as phone,
        emp_address as address,
        emp_dob as dob,
        emp_blood_group as bloodGroup,
        joining_date as joiningDate,
        emp_role as role,
        status,
        created_at as createdAt,
        updated_at as updatedAt
      FROM employees
      ORDER BY emp_id ASC
    `;
    return this.query(sql);
  }

  /**
   * Get a single employee by ID
   */
  async getEmployeeById(empId) {
    const sql = `
      SELECT 
        emp_id as id,
        emp_name as name,
        emp_email as email,
        emp_phone as phone,
        emp_address as address,
        emp_dob as dob,
        emp_blood_group as bloodGroup,
        joining_date as joiningDate,
        emp_role as role,
        status,
        created_at as createdAt,
        updated_at as updatedAt
      FROM employees
      WHERE emp_id = ?
    `;
    const results = await this.query(sql, [empId]);
    return results[0] || null;
  }

  /**
   * Create a new employee
   */
  async createEmployee(employeeData) {
    const {
      emp_id,
      emp_name,
      emp_email,
      emp_phone,
      emp_address,
      emp_dob,
      emp_blood_group,
      joining_date,
      emp_role = 'employee',
      status = 1,
      login_email,
      login_password
    } = employeeData;

    const sql = `
      INSERT INTO employees 
      (emp_id, emp_name, emp_email, emp_phone, emp_address, emp_dob, emp_blood_group, joining_date, emp_role, status, login_email, login_password)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const values = [emp_id, emp_name, emp_email, emp_phone, emp_address, emp_dob, emp_blood_group, joining_date, emp_role, status, login_email, login_password];
    return this.query(sql, values);
  }

  /**
   * Update an employee
   */
  async updateEmployee(empId, employeeData) {
    const updates = [];
    const values = [];

    const allowedFields = ['emp_name', 'emp_email', 'emp_phone', 'emp_address', 'emp_dob', 'emp_blood_group', 'joining_date', 'emp_role', 'status', 'login_email', 'login_password'];
    
    for (const field of allowedFields) {
      if (employeeData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(employeeData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(empId);
    const sql = `UPDATE employees SET ${updates.join(', ')} WHERE emp_id = ?`;
    return this.query(sql, values);
  }

  /**
   * Delete an employee
   */
  async deleteEmployee(empId) {
    const sql = 'DELETE FROM employees WHERE emp_id = ?';
    return this.query(sql, [empId]);
  }

  // ==================== LEAVE MANAGEMENT ====================

  /**
   * Get all leave history
   */
  async getLeaveHistory(empId = null) {
    let sql = `
      SELECT 
        lh.id,
        lh.emp_id as employeeId,
        e.emp_name as employeeName,
        e.emp_phone as employeePhone,
        e.emp_email as employeeEmail,
        e.emp_role as designation,
        e.joining_date as joiningDate,
        lh.leave_type as leaveType,
        lh.start_date as startDate,
        lh.end_date as endDate,
        lh.reason,
        lh.status
      FROM leave_history lh
      LEFT JOIN employees e ON lh.emp_id = e.emp_id
    `;
    
    if (empId) {
      sql += ' WHERE lh.emp_id = ?';
      return this.query(sql, [empId]);
    }
    
    sql += ' ORDER BY lh.start_date DESC';
    return this.query(sql);
  }

  /**
   * Create a leave record
   */
  async createLeave(leaveData) {
    const { emp_id, leave_type, start_date, end_date, reason, status = 'pending' } = leaveData;
    
    const sql = `
      INSERT INTO leave_history 
      (emp_id, leave_type, start_date, end_date, reason, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    return this.query(sql, [emp_id, leave_type, start_date, end_date, reason, status]);
  }

  /**
   * Update a leave record
   */
  async updateLeave(leaveId, leaveData) {
    const updates = [];
    const values = [];

    const allowedFields = ['leave_type', 'start_date', 'end_date', 'reason', 'status'];
    
    for (const field of allowedFields) {
      if (leaveData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(leaveData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(leaveId);
    const sql = `UPDATE leave_history SET ${updates.join(', ')} WHERE id = ?`;
    return this.query(sql, values);
  }

  /**
   * Delete a leave record
   */
  async deleteLeave(leaveId) {
    const sql = 'DELETE FROM leave_history WHERE id = ?';
    return this.query(sql, [leaveId]);
  }

  // ==================== PAYROLL MANAGEMENT ====================

  /**
   * Get all payroll records
   */
  async getPayroll(empId = null) {
    let sql = `
      SELECT 
        p.id,
        p.emp_id as employeeId,
        COALESCE(e.emp_name, CONCAT('Employee ', p.emp_id)) as employeeName,
        COALESCE(e.emp_email, '') as employeeEmail,
        COALESCE(e.emp_phone, '') as employeePhone,
        COALESCE(e.emp_role, 'Employee') as designation,
        COALESCE(e.joining_date, CURDATE()) as joiningDate,
        p.basic_salary as basicSalary,
        p.da,
        p.hra,
        p.allowances,
        p.other_earnings as otherEarnings,
        p.deductions,
        p.net_salary as netSalary,
        p.created_at as createdAt,
        p.updated_at as updatedAt
      FROM payroll p
      LEFT JOIN employees e ON p.emp_id = e.emp_id
    `;
    
    if (empId) {
      sql += ' WHERE p.emp_id = ?';
      return this.query(sql, [empId]);
    }
    
    sql += ' ORDER BY p.created_at DESC';
    return this.query(sql);
  }

  /**
   * Create a payroll record
   */
  async createPayroll(payrollData) {
    console.log('Creating payroll with data:', payrollData);
    
    const {
      emp_id,
      basic_salary,
      da = 0,
      hra = 0,
      allowances = 0,
      other_earnings = 0,
      deductions = 0
    } = payrollData;

    // Validate required fields
    if (!emp_id) {
      throw new Error('emp_id is required for payroll creation');
    }
    
    if (basic_salary === undefined || basic_salary === null) {
      throw new Error('basic_salary is required for payroll creation');
    }

    // Don't pass net_salary to INSERT - it's a GENERATED COLUMN in the database
    // MySQL will calculate it automatically
    const sql = `
      INSERT INTO payroll 
      (emp_id, basic_salary, da, hra, allowances, other_earnings, deductions)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    try {
      const result = await this.query(sql, [emp_id, basic_salary, da, hra, allowances, other_earnings, deductions]);
      console.log('Payroll created successfully:', result);
      return result;
    } catch (err) {
      console.error('Database error creating payroll:', err.message);
      throw err;
    }
  }

  /**
   * Update a payroll record
   */
  async updatePayroll(payrollId, payrollData) {
    console.log('Updating payroll ID:', payrollId, 'with data:', payrollData);
    
    const updates = [];
    const values = [];

    const allowedFields = ['basic_salary', 'da', 'hra', 'allowances', 'other_earnings', 'deductions'];
    
    for (const field of allowedFields) {
      if (payrollData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(payrollData[field]);
      }
    }

    // Don't try to update net_salary - it's a GENERATED COLUMN, MySQL will recalculate it automatically
    // The database will automatically recalculate net_salary when we update the salary components

    if (updates.length === 0) {
      console.log('No fields to update for payroll:', payrollId);
      return null;
    }

    values.push(payrollId);
    const sql = `UPDATE payroll SET ${updates.join(', ')} WHERE id = ?`;
    console.log('Update SQL:', sql, 'Values:', values);
    
    try {
      const result = await this.query(sql, values);
      console.log('Payroll updated successfully:', result);
      return result;
    } catch (err) {
      console.error('Error updating payroll:', err.message);
      throw err;
    }
  }

  /**
   * Delete a payroll record
   */
  async deletePayroll(payrollId) {
    const sql = 'DELETE FROM payroll WHERE id = ?';
    return this.query(sql, [payrollId]);
  }

  // ==================== PROJECT MANAGEMENT ====================

  /**
   * Get all projects
   */
  async getProjects() {
    const sql = `
      SELECT 
        id,
        project_name as projectName,
        client_name,
        project_budget,
        priority,
        project_handled_by,
        team_members,
        description,
        start_date as startDate,
        end_date as endDate,
        status,
        created_at as createdAt,
        updated_at as updatedAt
      FROM projects
      ORDER BY created_at DESC
    `;
    return this.query(sql);
  }

  /**
   * Get a single project
   */
  async getProjectById(projectId) {
    const sql = `
      SELECT 
        id,
        project_name as projectName,
        description,
        start_date as startDate,
        end_date as endDate,
        status,
        created_at as createdAt,
        updated_at as updatedAt
      FROM projects
      WHERE id = ?
    `;
    const results = await this.query(sql, [projectId]);
    return results[0] || null;
  }

  /**
   * Create a project
   */
  async createProject(projectData) {
    const { 
      project_name, 
      description, 
      start_date, 
      end_date, 
      status = 'active',
      client_name = '',
      project_budget = 0,
      priority = 'Medium',
      project_handled_by = '',
      team_members = ''
    } = projectData;
    
    // First check if projects table exists and what columns it has
    try {
      const sql = `
        INSERT INTO projects 
        (project_name, description, start_date, end_date, status, client_name, project_budget, priority, project_handled_by, team_members)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      return this.query(sql, [project_name, description, start_date, end_date, status, client_name, project_budget, priority, project_handled_by, team_members]);
    } catch (error) {
      // Fallback to basic fields if extended fields don't exist
      console.log('Trying basic project creation:', error.message);
      const basicSql = `
        INSERT INTO projects 
        (project_name, description, start_date, end_date, status)
        VALUES (?, ?, ?, ?, ?)
      `;
      
      return this.query(basicSql, [project_name, description, start_date, end_date, status]);
    }
  }

  /**
   * Update a project
   */
  async updateProject(projectId, projectData) {
    const updates = [];
    const values = [];

    const allowedFields = ['project_name', 'description', 'start_date', 'end_date', 'status'];
    
    for (const field of allowedFields) {
      if (projectData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(projectData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(projectId);
    const sql = `UPDATE projects SET ${updates.join(', ')} WHERE id = ?`;
    return this.query(sql, values);
  }

  /**
   * Delete a project
   */
  async deleteProject(projectId) {
    const sql = 'DELETE FROM projects WHERE id = ?';
    return this.query(sql, [projectId]);
  }

  // ==================== TASK MANAGEMENT ====================

  /**
   * Get all tasks
   */
  async getTasks(projectId = null) {
    let sql = `
      SELECT 
        t.id,
        t.project_id as projectId,
        p.project_name as projectName,
        t.task_name as taskName,
        t.description,
        t.handled_by as assignedTo,
        t.handled_by as createdBy,
        t.status,
        t.end_date as dueDate,
        t.created_at as createdAt,
        t.updated_at as updatedAt
      FROM tasks t
      LEFT JOIN projects p ON t.project_id = p.id
    `;
    
    if (projectId) {
      sql += ' WHERE t.project_id = ?';
      return this.query(sql, [projectId]);
    }
    
    sql += ' ORDER BY t.created_at DESC';
    return this.query(sql);
  }

  /**
   * Create a task
   */
  async createTask(taskData) {
    console.log('Creating task with data:', taskData);
    
    const { project_id, task_name, description, handled_by, status = 'Not Started', end_date } = taskData;
    
    // Validate required fields
    if (!task_name) {
      throw new Error('task_name is required for task creation');
    }
    
    const sql = `
      INSERT INTO tasks 
      (project_id, task_name, description, handled_by, status, end_date)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    try {
      const result = await this.query(sql, [project_id, task_name, description, handled_by, status, end_date]);
      console.log('Task created successfully:', result);
      return result;
    } catch (err) {
      console.error('Database error creating task:', err.message);
      throw err;
    }
  }

  /**
   * Update a task
   */
  async updateTask(taskId, taskData) {
    const updates = [];
    const values = [];

    const fieldMapping = {
      'project_id': 'project_id',
      'task_name': 'task_name',
      'description': 'description',
      'assignedTo': 'handled_by',
      'handled_by': 'handled_by',
      'status': 'status',
      'dueDate': 'end_date',
      'end_date': 'end_date'
    };
    
    for (const [field, dbField] of Object.entries(fieldMapping)) {
      if (taskData[field] !== undefined) {
        updates.push(`${dbField} = ?`);
        values.push(taskData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(taskId);
    const sql = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;
    return this.query(sql, values);
  }

  /**
   * Delete a task
   */
  async deleteTask(taskId) {
    const sql = 'DELETE FROM tasks WHERE id = ?';
    return this.query(sql, [taskId]);
  }

  // ==================== ATTENDANCE MANAGEMENT ====================

  /**
   * Get all attendance records
   */
  async getAttendance(empId = null) {
    let sql = `
      SELECT 
        a.id,
        a.emp_id as employeeId,
        e.emp_name as employeeName,
        a.date as attendanceDate,
        a.status,
        a.clock_in_time as checkInTime,
        a.clock_out_time as checkOutTime,
        a.total_hours as totalHours,
        a.created_at as createdAt,
        a.updated_at as updatedAt
      FROM attendance a
      LEFT JOIN employees e ON a.emp_id = e.emp_id
    `;
    
    if (empId) {
      sql += ' WHERE a.emp_id = ?';
      return this.query(sql, [empId]);
    }
    
    sql += ' ORDER BY a.date DESC';
    return this.query(sql);
  }

  /**
   * Create an attendance record
   */
  async createAttendance(attendanceData) {
    const { emp_id, date, status = 'Present', clock_in_time, clock_out_time, total_hours = 0 } = attendanceData;
    
    const sql = `
      INSERT INTO attendance 
      (emp_id, date, status, clock_in_time, clock_out_time, total_hours)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    return this.query(sql, [emp_id, date, status, clock_in_time, clock_out_time, total_hours]);
  }

  /**
   * Update an attendance record
   */
  async updateAttendance(attendanceId, attendanceData) {
    const updates = [];
    const values = [];

    const fieldMapping = {
      'status': 'status',
      'checkInTime': 'clock_in_time',
      'clock_in_time': 'clock_in_time',
      'checkOutTime': 'clock_out_time',
      'clock_out_time': 'clock_out_time',
      'totalHours': 'total_hours',
      'total_hours': 'total_hours'
    };
    
    for (const [field, dbField] of Object.entries(fieldMapping)) {
      if (attendanceData[field] !== undefined) {
        updates.push(`${dbField} = ?`);
        values.push(attendanceData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(attendanceId);
    const sql = `UPDATE attendance SET ${updates.join(', ')} WHERE id = ?`;
    return this.query(sql, values);
  }

  /**
   * Delete an attendance record
   */
  async deleteAttendance(attendanceId) {
    const sql = 'DELETE FROM attendance WHERE id = ?';
    return this.query(sql, [attendanceId]);
  }

  // ==================== CLOCK IN/OUT MANAGEMENT ====================

  /**
   * Get all clock in/out records
   */
  async getClockInOut(empId = null) {
    let sql = `
      SELECT 
        c.id,
        c.emp_id,
        e.emp_name,
        c.clock_in,
        c.clock_out,
        c.total_hours,
        c.date,
        c.status,
        c.created_at,
        c.updated_at
      FROM clockinout c
      LEFT JOIN employees e ON c.emp_id = e.emp_id
    `;
    
    if (empId) {
      sql += ' WHERE c.emp_id = ?';
      return this.query(sql, [empId]);
    }
    
    sql += ' ORDER BY c.created_at DESC';
    return this.query(sql);
  }

  /**
   * Create a clock in/out record
   */
  async createClockInOut(clockData) {
    const { emp_id, clock_in, clock_out = null, total_hours = 0, date } = clockData;
    
    const sql = `
      INSERT INTO clockinout 
      (emp_id, clock_in, clock_out, total_hours, date, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    const status = clock_out ? 'Clocked Out' : 'Clocked In';
    return this.query(sql, [emp_id, clock_in, clock_out, total_hours, date, status]);
  }

  /**
   * Update a clock in/out record
   */
  async updateClockInOut(clockId, clockData) {
    const updates = [];
    const values = [];

    const fieldMapping = {
      'clockInTime': 'clock_in',
      'clock_in': 'clock_in',
      'clock_in_time': 'clock_in',
      'clockOutTime': 'clock_out',
      'clock_out': 'clock_out',
      'clock_out_time': 'clock_out',
      'workHours': 'total_hours',
      'work_hours': 'total_hours',
      'total_hours': 'total_hours',
      'status': 'status'
    };
    
    for (const [field, dbField] of Object.entries(fieldMapping)) {
      if (clockData[field] !== undefined) {
        updates.push(`${dbField} = ?`);
        values.push(clockData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(clockId);
    const sql = `UPDATE clockinout SET ${updates.join(', ')} WHERE id = ?`;
    return this.query(sql, values);
  }

  /**
   * Delete a clock in/out record
   */
  async deleteClockInOut(clockId) {
    const sql = 'DELETE FROM clockinout WHERE id = ?';
    return this.query(sql, [clockId]);
  }

  /**
   * Get clock in/out records for a specific date
   */
  async getClockInOutByDate(date) {
    const sql = `
      SELECT 
        c.id,
        c.emp_id,
        e.emp_name,
        c.clock_in,
        c.clock_out,
        c.total_hours,
        c.date,
        c.status,
        c.created_at,
        c.updated_at
      FROM clockinout c
      LEFT JOIN employees e ON c.emp_id = e.emp_id
      WHERE DATE(c.date) = DATE(?)
      ORDER BY e.emp_name ASC
    `;
    return this.query(sql, [date]);
  }

  /**
   * Get clock in/out records for a date range
   */
  async getClockInOutByDateRange(startDate, endDate) {
    const sql = `
      SELECT 
        c.id,
        c.emp_id,
        e.emp_name,
        c.clock_in,
        c.clock_out,
        c.total_hours,
        c.date,
        c.status,
        c.created_at,
        c.updated_at
      FROM clockinout c
      LEFT JOIN employees e ON c.emp_id = e.emp_id
      WHERE DATE(c.date) BETWEEN DATE(?) AND DATE(?)
      ORDER BY c.date DESC, e.emp_name ASC
    `;
    return this.query(sql, [startDate, endDate]);
  }

  /**
   * Get attendance statistics for a specific date
   */
  async getAttendanceStatistics(date) {
    const sql = `
      SELECT 
        COUNT(DISTINCT e.emp_id) as totalEmployees,
        SUM(CASE WHEN c.status = 'Clocked Out' THEN 1 ELSE 0 END) as presentCount,
        COUNT(DISTINCT e.emp_id) - COALESCE(SUM(CASE WHEN c.status = 'Clocked Out' THEN 1 ELSE 0 END), 0) as absentCount,
        ROUND(AVG(CASE WHEN c.total_hours > 0 THEN c.total_hours ELSE NULL END), 2) as averageHours
      FROM employees e
      LEFT JOIN clockinout c ON e.emp_id = c.emp_id AND DATE(c.date) = DATE(?)
      WHERE e.status = 1
    `;
    return this.query(sql, [date]);
  }

  /**
   * Get attendance statistics for a date range
   */
  async getAttendanceStatisticsByDateRange(startDate, endDate) {
    const sql = `
      SELECT 
        c.date,
        COUNT(DISTINCT e.emp_id) as totalEmployees,
        SUM(CASE WHEN c.status = 'Clocked Out' THEN 1 ELSE 0 END) as presentCount,
        COUNT(DISTINCT e.emp_id) - COALESCE(SUM(CASE WHEN c.status = 'Clocked Out' THEN 1 ELSE 0 END), 0) as absentCount,
        ROUND(AVG(CASE WHEN c.total_hours > 0 THEN c.total_hours ELSE NULL END), 2) as averageHours
      FROM employees e
      LEFT JOIN clockinout c ON e.emp_id = c.emp_id AND DATE(c.date) BETWEEN DATE(?) AND DATE(?)
      WHERE e.status = 1
      GROUP BY c.date
      ORDER BY c.date DESC
    `;
    return this.query(sql, [startDate, endDate]);
  }

  /**
   * Get today's clock in/out records
   */
  async getTodayClockInOut() {
    const sql = `
      SELECT 
        c.id,
        c.emp_id,
        e.emp_name,
        c.clock_in,
        c.clock_out,
        c.total_hours,
        c.date,
        c.status,
        c.created_at,
        c.updated_at
      FROM clockinout c
      LEFT JOIN employees e ON c.emp_id = e.emp_id
      WHERE DATE(c.date) = CURDATE()
      ORDER BY e.emp_name ASC
    `;
    return this.query(sql);
  }

  // ==================== SYSTEM SETTINGS ====================

  async getCompanyInfo() {
    const sql = `SELECT * FROM company_information LIMIT 1`;
    const results = await this.query(sql);
    return results[0] || null;
  }

  async updateCompanyInfo(companyData) {
    const { name, address, phone, email, website, registrationNumber } = companyData;
    const sql = `
      INSERT INTO company_information (name, address, phone, email, website, registration_number)
      VALUES (?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      name = VALUES(name), address = VALUES(address), phone = VALUES(phone),
      email = VALUES(email), website = VALUES(website), registration_number = VALUES(registration_number)
    `;
    return this.query(sql, [name, address, phone, email, website, registrationNumber]);
  }

  async getSecuritySettings() {
    const sql = `SELECT * FROM security_settings LIMIT 1`;
    const results = await this.query(sql);
    return results[0] || null;
  }

  async updateSecuritySettings(securityData) {
    const { passwordMinLength, sessionTimeout, maxLoginAttempts, passwordExpiryDays, twoFactorAuth } = securityData;
    const sql = `
      INSERT INTO security_settings (password_min_length, session_timeout, max_login_attempts, password_expiry_days, two_factor_auth)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      password_min_length = VALUES(password_min_length), session_timeout = VALUES(session_timeout),
      max_login_attempts = VALUES(max_login_attempts), password_expiry_days = VALUES(password_expiry_days),
      two_factor_auth = VALUES(two_factor_auth)
    `;
    return this.query(sql, [passwordMinLength, sessionTimeout, maxLoginAttempts, passwordExpiryDays, twoFactorAuth]);
  }

  async getDepartments() {
    const sql = `SELECT * FROM department_management ORDER BY name ASC`;
    return this.query(sql);
  }

  async updateDepartments(departments) {
    await this.query('DELETE FROM department_management');
    for (const dept of departments) {
      const sql = `INSERT INTO department_management (name, head, employees, budget) VALUES (?, ?, ?, ?)`;
      await this.query(sql, [dept.name, dept.head, dept.employees, dept.budget]);
    }
    return true;
  }

  async getSystemConfig() {
    const sql = `SELECT * FROM system_configuration LIMIT 1`;
    const results = await this.query(sql);
    return results[0] || null;
  }

  async updateSystemConfig(configData) {
    const { emailNotifications, backupFrequency, retentionPeriod, maintenanceWindow } = configData;
    const sql = `
      INSERT INTO system_configuration (email_notifications, backup_frequency, retention_period, maintenance_window)
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      email_notifications = VALUES(email_notifications), backup_frequency = VALUES(backup_frequency),
      retention_period = VALUES(retention_period), maintenance_window = VALUES(maintenance_window)
    `;
    return this.query(sql, [emailNotifications, backupFrequency, retentionPeriod, maintenanceWindow]);
  }
}

export default new SuperAdminDBConnector();

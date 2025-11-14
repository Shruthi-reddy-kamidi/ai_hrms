import pool from './db.js';

/**
 * Admin Database Connector
 * Handles all database operations for Admin dashboard
 * Independent from Super Admin and Employee dashboards
 */
class AdminDBConnector {
  /**
   * Execute a query with error handling
   */
  async query(sql, values = []) {
    try {
      const [results] = await pool.execute(sql, values);
      return results;
    } catch (error) {
      console.error('Admin DB query error:', error);
      throw error;
    }
  }

  // ==================== EMPLOYEE MANAGEMENT ====================
  
  /**
   * Get all employees for Admin view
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
      WHERE emp_role != 'Super Admin'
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
      WHERE emp_id = ? AND emp_role != 'Super Admin'
    `;
    const results = await this.query(sql, [empId]);
    return results[0] || null;
  }

  /**
   * Create a new employee (Admin can't create Super Admin)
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
      emp_role = 'Employee',
      status = 1
    } = employeeData;

    // Prevent creating Super Admin
    if (emp_role === 'Super Admin') {
      throw new Error('Admin cannot create Super Admin accounts');
    }

    const sql = `
      INSERT INTO employees 
      (emp_id, emp_name, emp_email, emp_phone, emp_address, emp_dob, emp_blood_group, joining_date, emp_role, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const values = [emp_id, emp_name, emp_email, emp_phone, emp_address, emp_dob, emp_blood_group, joining_date, emp_role, status];
    return this.query(sql, values);
  }

  /**
   * Update an employee (Admin can't modify Super Admin)
   */
  async updateEmployee(empId, employeeData) {
    // Check if trying to modify Super Admin
    const existing = await this.getEmployeeById(empId);
    if (!existing) {
      throw new Error('Employee not found or access denied');
    }

    const updates = [];
    const values = [];

    const allowedFields = ['emp_name', 'emp_email', 'emp_phone', 'emp_address', 'emp_dob', 'emp_blood_group', 'joining_date', 'emp_role', 'status'];
    
    for (const field of allowedFields) {
      if (employeeData[field] !== undefined) {
        // Prevent setting role to Super Admin
        if (field === 'emp_role' && employeeData[field] === 'Super Admin') {
          throw new Error('Admin cannot assign Super Admin role');
        }
        updates.push(`${field} = ?`);
        values.push(employeeData[field]);
      }
    }

    if (updates.length === 0) return null;

    values.push(empId);
    const sql = `UPDATE employees SET ${updates.join(', ')} WHERE emp_id = ? AND emp_role != 'Super Admin'`;
    return this.query(sql, values);
  }

  /**
   * Delete an employee (Admin can't delete Super Admin)
   */
  async deleteEmployee(empId) {
    const sql = 'DELETE FROM employees WHERE emp_id = ? AND emp_role != \'Super Admin\'';
    return this.query(sql, [empId]);
  }

  /**
   * Search employees by name, email, or phone
   */
  async searchEmployees(searchTerm) {
    const sql = `
      SELECT 
        emp_id as id,
        emp_name as name,
        emp_email as email,
        emp_phone as phone,
        emp_role as role,
        status
      FROM employees
      WHERE emp_role != 'Super Admin'
      AND (emp_name LIKE ? OR emp_email LIKE ? OR emp_phone LIKE ?)
      ORDER BY emp_name ASC
    `;
    const term = `%${searchTerm}%`;
    return this.query(sql, [term, term, term]);
  }

  /**
   * Get employees by department
   */
  async getEmployeesByDepartment(department) {
    const sql = `
      SELECT 
        emp_id as id,
        emp_name as name,
        emp_email as email,
        emp_phone as phone,
        emp_address as address,
        emp_role as role,
        status
      FROM employees
      WHERE emp_role != 'Super Admin'
      AND emp_address LIKE ?
      ORDER BY emp_name ASC
    `;
    return this.query(sql, [`%${department}%`]);
  }

  // ==================== LEAVE HISTORY ====================

  /**
   * Get all leave history (optionally filtered by employee)
   */
  async getLeaveHistory(employeeId = null) {
    let sql = `
      SELECT 
        id,
        employee_id as employeeId,
        leave_type as leaveType,
        start_date as startDate,
        end_date as endDate,
        reason,
        status,
        created_at as createdAt
      FROM leave_history
    `;
    
    if (employeeId) {
      sql += ` WHERE employee_id = ?`;
      return this.query(sql, [employeeId]);
    }
    
    sql += ` ORDER BY created_at DESC`;
    return this.query(sql);
  }

  /**
   * Get leave history by ID
   */
  async getLeaveHistoryById(leaveId) {
    const sql = `
      SELECT * FROM leave_history WHERE id = ?
    `;
    const results = await this.query(sql, [leaveId]);
    return results[0] || null;
  }

  /**
   * Create leave history entry
   */
  async createLeaveHistory(leaveData) {
    const { employee_id, leave_type, start_date, end_date, reason, status = 'Pending' } = leaveData;
    const sql = `
      INSERT INTO leave_history 
      (employee_id, leave_type, start_date, end_date, reason, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    return this.query(sql, [employee_id, leave_type, start_date, end_date, reason, status]);
  }

  /**
   * Update leave history entry
   */
  async updateLeaveHistory(leaveId, leaveData) {
    const { employee_id, leave_type, start_date, end_date, reason, status } = leaveData;
    const sql = `
      UPDATE leave_history 
      SET employee_id = ?, leave_type = ?, start_date = ?, end_date = ?, reason = ?, status = ?
      WHERE id = ?
    `;
    return this.query(sql, [employee_id, leave_type, start_date, end_date, reason, status, leaveId]);
  }

  /**
   * Delete leave history entry
   */
  async deleteLeaveHistory(leaveId) {
    const sql = `DELETE FROM leave_history WHERE id = ?`;
    return this.query(sql, [leaveId]);
  }

  // ==================== ATTENDANCE ====================

  /**
   * Get all attendance records (optionally filtered by employee)
   */
  async getAttendance(employeeId = null) {
    console.log('AdminDBConnector.getAttendance called with employeeId:', employeeId);
    let sql = `
      SELECT 
        a.id,
        a.emp_id as employeeId,
        a.emp_name as employeeName,
        a.team,
        a.date as attendanceDate,
        a.clock_in_time as checkInTime,
        a.clock_out_time as checkOutTime,
        a.total_hours as totalHours,
        a.status,
        a.break_time as breakTime,
        a.late_time as lateTime,
        a.leaves_this_month as leavesThisMonth,
        a.pending_projects as pendingProjects,
        a.work_report as workReport,
        a.weekly_status as weeklyStatus,
        a.monthly_status as monthlyStatus,
        a.performance,
        a.created_at as createdAt,
        a.updated_at as updatedAt
      FROM attendance a
    `;
    
    if (employeeId) {
      sql += ` WHERE a.emp_id = ?`;
      console.log('Executing SQL with employeeId filter:', sql);
      const result = await this.query(sql, [employeeId]);
      console.log('Query result with filter:', result?.length || 0, 'records');
      return result;
    }
    
    sql += ` ORDER BY a.date DESC`;
    console.log('Executing SQL without filter:', sql);
    const result = await this.query(sql);
    console.log('Query result without filter:', result?.length || 0, 'records');
    return result;
  }

  /**
   * Get attendance by ID
   */
  async getAttendanceById(attendanceId) {
    const sql = `
      SELECT 
        id,
        emp_id,
        emp_name,
        team,
        date,
        clock_in_time as checkInTime,
        clock_out_time as checkOutTime,
        total_hours as totalHours,
        status,
        break_time as breakTime,
        late_time as lateTime,
        leaves_this_month as leavesThisMonth,
        pending_projects as pendingProjects,
        work_report as workReport,
        weekly_status as weeklyStatus,
        monthly_status as monthlyStatus,
        performance,
        created_at as createdAt,
        updated_at as updatedAt
      FROM attendance 
      WHERE id = ?
    `;
    const results = await this.query(sql, [attendanceId]);
    return results[0] || null;
  }

  /**
   * Create attendance record
   */
  async createAttendance(attendanceData) {
    const { emp_id, date, clock_in_time, clock_out_time, total_hours, status = 'Present' } = attendanceData;
    const sql = `
      INSERT INTO attendance 
      (emp_id, date, clock_in_time, clock_out_time, total_hours, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    return this.query(sql, [emp_id, date, clock_in_time, clock_out_time, total_hours, status]);
  }

  /**
   * Update attendance record
   */
  async updateAttendance(attendanceId, attendanceData) {
    const { emp_id, date, clock_in_time, clock_out_time, total_hours, status } = attendanceData;
    const sql = `
      UPDATE attendance 
      SET emp_id = ?, date = ?, clock_in_time = ?, clock_out_time = ?, total_hours = ?, status = ?
      WHERE id = ?
    `;
    return this.query(sql, [emp_id, date, clock_in_time, clock_out_time, total_hours, status, attendanceId]);
  }

  /**
   * Delete attendance record
   */
  async deleteAttendance(attendanceId) {
    const sql = `DELETE FROM attendance WHERE id = ?`;
    return this.query(sql, [attendanceId]);
  }

  // ==================== CLOCK IN/OUT ====================

  /**
   * Get all clock in/out records (optionally filtered by employee)
   */
  async getClockInOut(employeeId = null) {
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
    
    if (employeeId) {
      sql += ` WHERE c.emp_id = ?`;
      return this.query(sql, [employeeId]);
    }
    
    sql += ` ORDER BY c.created_at DESC`;
    return this.query(sql);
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
      WHERE e.status = 1 AND e.emp_role != 'Super Admin'
    `;
    return this.query(sql, [date]);
  }

  /**
   * Get clock in/out by ID
   */
  async getClockInOutById(clockId) {
    const sql = `SELECT * FROM clockinout WHERE id = ?`;
    const results = await this.query(sql, [clockId]);
    return results[0] || null;
  }

  /**
   * Create clock in/out record
   */
  async createClockInOut(clockData) {
    const { employee_id, clock_in, clock_out, status = 'Active' } = clockData;
    const sql = `
      INSERT INTO clockinout 
      (employee_id, clock_in, clock_out, status)
      VALUES (?, ?, ?, ?)
    `;
    return this.query(sql, [employee_id, clock_in, clock_out, status]);
  }

  /**
   * Update clock in/out record
   */
  async updateClockInOut(clockId, clockData) {
    const { employee_id, clock_in, clock_out, status } = clockData;
    const sql = `
      UPDATE clockinout 
      SET employee_id = ?, clock_in = ?, clock_out = ?, status = ?
      WHERE id = ?
    `;
    return this.query(sql, [employee_id, clock_in, clock_out, status, clockId]);
  }

  /**
   * Delete clock in/out record
   */
  async deleteClockInOut(clockId) {
    const sql = `DELETE FROM clockinout WHERE id = ?`;
    return this.query(sql, [clockId]);
  }

  // ==================== LEAVE HISTORY ====================

  /**
   * Get all leave records (optionally filtered by employee)
   */
  async getLeaveHistory(empId = null) {
    let sql = `
      SELECT 
        lh.id,
        lh.emp_id as empId,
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
      sql += ` WHERE lh.emp_id = ?`;
      return this.query(sql, [empId]);
    }
    
    sql += ` ORDER BY lh.start_date DESC`;
    return this.query(sql);
  }

  /**
   * Get single leave record by ID
   */
  async getLeaveById(leaveId) {
    const sql = `
      SELECT 
        id,
        emp_id as empId,
        start_date as startDate,
        end_date as endDate,
        leave_type as leaveType,
        status,
        reason,
        created_at as createdAt
      FROM leave_history
      WHERE id = ?
    `;
    const results = await this.query(sql, [leaveId]);
    return results[0] || null;
  }

  /**
   * Create leave record
   */
  async createLeave(leaveData) {
    const { emp_id, start_date, end_date, leave_type, status, reason } = leaveData;
    const sql = `
      INSERT INTO leave_history (emp_id, start_date, end_date, leave_type, status, reason)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    return this.query(sql, [emp_id, start_date, end_date, leave_type, status, reason]);
  }

  /**
   * Update leave record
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
   * Delete leave record
   */
  async deleteLeave(leaveId) {
    const sql = `DELETE FROM leave_history WHERE id = ?`;
    return this.query(sql, [leaveId]);
  }

  // ==================== PAYROLL ====================

  /**
   * Get all payroll records
   */
  async getPayroll(empId = null) {
    let sql = `
      SELECT 
        p.id,
        p.emp_id as empId,
        p.emp_name as empName,
        p.emp_phone as empPhone,
        e.emp_email as empEmail,
        e.emp_role as designation,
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
      sql += ` WHERE p.emp_id = ?`;
      return this.query(sql, [empId]);
    }
    
    sql += ` ORDER BY p.created_at DESC`;
    return this.query(sql);
  }

  /**
   * Get single payroll record by ID
   */
  async getPayrollById(payrollId) {
    const sql = `
      SELECT 
        p.id,
        p.emp_id as empId,
        p.emp_name as empName,
        p.emp_phone as empPhone,
        e.emp_email as empEmail,
        e.emp_role as designation,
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
      WHERE p.id = ?
    `;
    const results = await this.query(sql, [payrollId]);
    return results[0] || null;
  }

  /**
   * Create payroll record
   */
  async createPayroll(payrollData) {
    const { emp_id, emp_name, emp_phone, basic_salary, da, hra, allowances, other_earnings, deductions } = payrollData;
    const sql = `
      INSERT INTO payroll (emp_id, emp_name, emp_phone, basic_salary, da, hra, allowances, other_earnings, deductions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    return this.query(sql, [emp_id, emp_name, emp_phone, basic_salary, da, hra, allowances, other_earnings, deductions]);
  }

  /**
   * Update payroll record
   */
  async updatePayroll(payrollId, payrollData) {
    const { emp_id, emp_name, emp_phone, basic_salary, da, hra, allowances, other_earnings, deductions } = payrollData;
    const sql = `
      UPDATE payroll 
      SET emp_id = ?, emp_name = ?, emp_phone = ?, basic_salary = ?, da = ?, hra = ?, allowances = ?, other_earnings = ?, deductions = ?
      WHERE id = ?
    `;
    return this.query(sql, [emp_id, emp_name, emp_phone, basic_salary, da, hra, allowances, other_earnings, deductions, payrollId]);
  }

  /**
   * Delete payroll record
   */
  async deletePayroll(payrollId) {
    const sql = `DELETE FROM payroll WHERE id = ?`;
    return this.query(sql, [payrollId]);
  }

  // ==================== TASKS ====================

  /**
   * Get all tasks
   */
  async getTasks(projectId = null) {
    let sql = `
      SELECT 
        id,
        project_id as projectId,
        project_name as projectName,
        task_name as taskName,
        created_by as createdBy,
        handled_by as handledBy,
        status,
        priority,
        comments,
        start_date as startDate,
        end_date as endDate,
        description,
        created_at as createdAt,
        updated_at as updatedAt,
        file_attachment as fileAttachment
      FROM tasks
    `;
    
    if (projectId) {
      sql += ` WHERE project_id = ?`;
      return this.query(sql, [projectId]);
    }
    
    sql += ` ORDER BY created_at DESC`;
    return this.query(sql);
  }

  /**
   * Get single task by ID
   */
  async getTaskById(taskId) {
    const sql = `
      SELECT 
        id,
        project_id as projectId,
        project_name as projectName,
        task_name as taskName,
        created_by as createdBy,
        handled_by as handledBy,
        status,
        priority,
        comments,
        start_date as startDate,
        end_date as endDate,
        description,
        created_at as createdAt,
        updated_at as updatedAt,
        file_attachment as fileAttachment
      FROM tasks
      WHERE id = ?
    `;
    const results = await this.query(sql, [taskId]);
    return results[0] || null;
  }

  /**
   * Create task
   */
  async createTask(taskData) {
    const { project_id, project_name, task_name, created_by, handled_by, status, priority, comments, start_date, end_date, description, file_attachment } = taskData;
    const sql = `
      INSERT INTO tasks (project_id, project_name, task_name, created_by, handled_by, status, priority, comments, start_date, end_date, description, file_attachment)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    return this.query(sql, [project_id, project_name, task_name, created_by, handled_by, status, priority, comments, start_date, end_date, description, file_attachment]);
  }

  /**
   * Update task
   */
  async updateTask(taskId, taskData) {
    const { project_id, project_name, task_name, created_by, handled_by, status, priority, comments, start_date, end_date, description, file_attachment } = taskData;
    const sql = `
      UPDATE tasks 
      SET project_id = ?, project_name = ?, task_name = ?, created_by = ?, handled_by = ?, status = ?, priority = ?, comments = ?, start_date = ?, end_date = ?, description = ?, file_attachment = ?
      WHERE id = ?
    `;
    return this.query(sql, [project_id, project_name, task_name, created_by, handled_by, status, priority, comments, start_date, end_date, description, file_attachment, taskId]);
  }

  /**
   * Delete task
   */
  async deleteTask(taskId) {
    const sql = `DELETE FROM tasks WHERE id = ?`;
    return this.query(sql, [taskId]);
  }

  // ==================== PROJECTS ====================

  /**
   * Get all projects
   */
  async getProjects() {
    const sql = `
      SELECT 
        id,
        project_name as projectName,
        client_name as clientName,
        client_number as clientNumber,
        email,
        project_budget as projectBudget,
        pip_name as pipName,
        milestone,
        start_date as startDate,
        end_date as endDate,
        description,
        project_handled_by as projectHandledBy,
        team_members as teamMembers,
        priority,
        status,
        created_at as createdAt,
        updated_at as updatedAt,
        company_logo as companyLogo,
        sop_eop_file as sopEopFile
      FROM projects
      ORDER BY created_at DESC
    `;
    return this.query(sql);
  }

  /**
   * Get single project by ID
   */
  async getProjectById(projectId) {
    const sql = `
      SELECT 
        id,
        project_name as projectName,
        client_name as clientName,
        client_number as clientNumber,
        email,
        project_budget as projectBudget,
        pip_name as pipName,
        milestone,
        start_date as startDate,
        end_date as endDate,
        description,
        project_handled_by as projectHandledBy,
        team_members as teamMembers,
        priority,
        status,
        created_at as createdAt,
        updated_at as updatedAt,
        company_logo as companyLogo,
        sop_eop_file as sopEopFile
      FROM projects
      WHERE id = ?
    `;
    const results = await this.query(sql, [projectId]);
    return results[0] || null;
  }

  /**
   * Create project
   */
  async createProject(projectData) {
    const { project_name, client_name, client_number, email, project_budget, pip_name, milestone, start_date, end_date, description, project_handled_by, team_members, priority, status, company_logo, sop_eop_file } = projectData;
    const sql = `
      INSERT INTO projects (project_name, client_name, client_number, email, project_budget, pip_name, milestone, start_date, end_date, description, project_handled_by, team_members, priority, status, company_logo, sop_eop_file)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    return this.query(sql, [project_name, client_name, client_number, email, project_budget, pip_name, milestone, start_date, end_date, description, project_handled_by, team_members, priority, status, company_logo, sop_eop_file]);
  }

  /**
   * Update project
   */
  async updateProject(projectId, projectData) {
    const { project_name, client_name, client_number, email, project_budget, pip_name, milestone, start_date, end_date, description, project_handled_by, team_members, priority, status, company_logo, sop_eop_file } = projectData;
    const sql = `
      UPDATE projects 
      SET project_name = ?, client_name = ?, client_number = ?, email = ?, project_budget = ?, pip_name = ?, milestone = ?, start_date = ?, end_date = ?, description = ?, project_handled_by = ?, team_members = ?, priority = ?, status = ?, company_logo = ?, sop_eop_file = ?
      WHERE id = ?
    `;
    return this.query(sql, [project_name, client_name, client_number, email, project_budget, pip_name, milestone, start_date, end_date, description, project_handled_by, team_members, priority, status, company_logo, sop_eop_file, projectId]);
  }

  /**
   * Delete project
   */
  async deleteProject(projectId) {
    const sql = `DELETE FROM projects WHERE id = ?`;
    return this.query(sql, [projectId]);
  }
}

export default new AdminDBConnector();
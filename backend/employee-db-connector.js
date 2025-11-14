import pool from './db.js';

/**
 * Employee Database Connector
 * Handles all database operations for Employee dashboard
 */
class EmployeeDBConnector {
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

  // ==================== LEAVE MANAGEMENT ====================
  
  /**
   * Get employee's leave history
   */
  async getEmployeeLeaves(empId) {
    // Handle different ID formats and specific demo account mapping
    let employeeId = empId;
    
    console.log('Getting leaves for empId:', empId);
    
    // Map demo employee to ES012
    if (empId === 'employee@demo.com' || empId === 'emp123' || empId === '12' || empId === 12) {
      employeeId = 'ES012';
    } else if (empId && !empId.toString().startsWith('ES') && !empId.toString().startsWith('emp')) {
      employeeId = `ES${empId.toString().padStart(3, '0')}`;
    }
    
    console.log('Final employeeId for query:', employeeId);
    
    // Also get records with NULL emp_id for demo employee (temporary fix)
    const sql = `
      SELECT 
        id,
        leave_type as leaveType,
        start_date as startDate,
        end_date as endDate,
        reason,
        status,
        created_at as createdAt
      FROM leave_history
      WHERE emp_id = ? OR (emp_id IS NULL AND ? = 'ES012')
      ORDER BY created_at DESC
    `;
    return this.query(sql, [employeeId, employeeId]);
  }

  /**
   * Submit a new leave request
   */
  async submitLeaveRequest(leaveData) {
    const { employeeId, leaveType, startDate, endDate, reason } = leaveData;
    
    console.log('Original employeeId:', employeeId);
    
    // Handle different ID formats and specific demo account mapping
    let empId = employeeId;
    
    // Get userId from localStorage if employeeId is not provided
    if (!empId) {
      empId = '12'; // Default to demo employee
    }
    
    // Map demo employee to ES012
    if (empId === 'employee@demo.com' || empId === 'emp123' || empId === '12' || empId === 12) {
      empId = 'ES012';
    } else if (empId && !empId.toString().startsWith('ES') && !empId.toString().startsWith('emp')) {
      empId = `ES${empId.toString().padStart(3, '0')}`;
    }
    
    console.log('Final empId for database:', empId);
    
    const sql = `
      INSERT INTO leave_history 
      (emp_id, leave_type, start_date, end_date, reason, status)
      VALUES (?, ?, ?, ?, ?, 'Pending')
    `;
    
    return this.query(sql, [empId, leaveType, startDate, endDate, reason]);
  }
}

export default new EmployeeDBConnector();
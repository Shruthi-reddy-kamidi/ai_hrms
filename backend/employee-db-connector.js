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
   * Get employee's profile information
   */
  async getUserProfile(userId) {
    console.log('Getting profile for userId:', userId);
    
    try {
      // Determine if we should search by slno (numeric) or emp_id (string starting with ES)
      const isNumeric = /^\d+$/.test(userId);
      const whereClause = isNumeric ? 'slno = ?' : 'emp_id = ?';
      
      const sql = `
        SELECT 
          slno as id,
          name,
          email,
          emp_id,
          photo,
          emp_role as role
        FROM users
        WHERE ${whereClause}
      `;
      
      const results = await this.query(sql, [userId]);
      if (results.length === 0) {
        // Try to find user in employees table as fallback
        console.log('User not found in users table, trying employees table');
        const empSql = `
          SELECT 
            emp_id as id,
            emp_name as name,
            emp_email as email,
            emp_id,
            NULL as photo,
            emp_role as role
          FROM employees
          WHERE emp_id = ? OR emp_id = ?
        `;
        
        const empResults = await this.query(empSql, [userId, `ES${userId.toString().padStart(3, '0')}`]);
        if (empResults.length > 0) {
          return empResults[0];
        }
        
        throw new Error(`User not found with identifier: ${userId}`);
      }
      
      const user = results[0];
      // Convert photo buffer to base64 if it exists
      if (user.photo && Buffer.isBuffer(user.photo)) {
        user.photo = user.photo.toString('base64');
      }
      
      return user;
    } catch (error) {
      console.error('Error in getUserProfile:', error);
      throw error;
    }
  }

  /**
   * Update employee's profile information
   */
  async updateUserProfile(userId, profileData) {
    // Only extract allowed fields to update
    const { name, email, role, photo, password } = profileData;
    
    console.log('Updating profile for userId:', userId);
    console.log('Profile data (without photo/password):', { 
      name, 
      email, 
      role, 
      photo: photo ? '[PHOTO_DATA]' : undefined,
      password: password ? '[PASSWORD_REDACTED]' : undefined
    });
    
    // Validate userId
    if (!userId) {
      throw new Error('User ID is required');
    }
    
    // Validate profileData
    if (!profileData || typeof profileData !== 'object') {
      throw new Error('Profile data must be an object');
    }
    
    // Determine if we should search by slno (numeric) or emp_id (string starting with ES)
    const isNumeric = /^\d+$/.test(userId);
    const whereClause = isNumeric ? 'slno = ?' : 'emp_id = ?';
    
    // Handle photo data - convert data URL to buffer if needed
    let photoBuffer = null;
    if (photo) {
      if (typeof photo === 'string' && photo.length > 0) {
        try {
          // If it's a data URL, extract the base64 part
          if (photo.startsWith('data:')) {
            const base64Data = photo.split(',')[1];
            if (!base64Data) {
              console.log('Invalid photo data format, skipping photo update');
              photoBuffer = null;
            } else {
              // Check photo size limit (2MB for base64)
              const maxSize = 2 * 1024 * 1024; // 2MB in bytes
              if (base64Data.length > maxSize) {
                console.log('Photo size too large, skipping photo update');
                photoBuffer = null;
              } else {
                photoBuffer = Buffer.from(base64Data, 'base64');
              }
            }
          } else if (photo.startsWith('/9j/') || photo.startsWith('iVBORw0KGgo')) {
            // It's already base64 data from database, skip updating
            console.log('Photo is existing database data, skipping update');
            photoBuffer = null;
          } else {
            // Try to convert as base64
            try {
              photoBuffer = Buffer.from(photo, 'base64');
            } catch (err) {
              console.log('Failed to convert base64 photo, skipping:', err.message);
              photoBuffer = null;
            }
          }
        } catch (err) {
          console.log('Photo processing error, skipping photo update:', err.message);
          photoBuffer = null;
        }
      }
    }
    
    // Build dynamic update query
    const updateFields = [];
    const values = [];
    
    if (name !== undefined && name !== null) {
      updateFields.push('name = ?');
      values.push(name);
    }
    if (email !== undefined && email !== null) {
      updateFields.push('email = ?');
      values.push(email);
    }
    if (role !== undefined && role !== null) {
      updateFields.push('emp_role = ?');
      values.push(role);
    }
    // Note: Password updates should be handled separately with proper hashing
    // For now, we'll skip password updates if provided
    if (photoBuffer !== null && Buffer.isBuffer(photoBuffer)) {
      updateFields.push('photo = ?');
      values.push(photoBuffer);
      console.log('Including photo in update, buffer size:', photoBuffer.length);
    }
    
    if (updateFields.length === 0) {
      throw new Error('No fields to update');
    }
    
    values.push(userId);
    
    const sql = `
      UPDATE users
      SET ${updateFields.join(', ')}
      WHERE ${whereClause}
    `;
    
    console.log('Update SQL:', sql);
    console.log('Update values (excluding photo buffer):', values.map((v, i) => i === values.length - 2 && photoBuffer ? '[PHOTO_BUFFER]' : v));
    
    try {
      const result = await this.query(sql, values);
      console.log('Update result:', result);
      
      if (result.affectedRows === 0) {
        throw new Error(`No user found with identifier: ${userId}`);
      }
      
      return result;
    } catch (dbError) {
      console.error('Database update error:', dbError);
      if (dbError.code === 'ER_DATA_TOO_LONG') {
        throw new Error('Data too long for database field. Photo may be too large.');
      } else if (dbError.code === 'ER_BAD_FIELD_ERROR') {
        throw new Error('Invalid field in update query');
      } else {
        throw new Error(`Database update failed: ${dbError.message}`);
      }
    }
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
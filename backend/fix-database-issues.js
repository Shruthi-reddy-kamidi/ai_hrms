import pool from './db.js';

/**
 * Fix database issues for HRMS system
 */
async function fixDatabaseIssues() {
  const connection = await pool.getConnection();
  
  try {
    console.log('🔧 Starting database fixes...');
    
    // 1. Fix payroll table - add missing columns
    console.log('1. Fixing payroll table...');
    try {
      await connection.execute(`
        ALTER TABLE payroll 
        ADD COLUMN IF NOT EXISTS emp_name VARCHAR(255) AFTER emp_id,
        ADD COLUMN IF NOT EXISTS emp_phone VARCHAR(20) AFTER emp_name
      `);
      console.log('✓ Added missing columns to payroll table');
    } catch (err) {
      console.log('Note: Payroll columns may already exist');
    }
    
    // 2. Update payroll with employee names
    console.log('2. Updating payroll with employee names...');
    await connection.execute(`
      UPDATE payroll p 
      LEFT JOIN employees e ON p.emp_id = e.emp_id 
      SET p.emp_name = COALESCE(e.emp_name, CONCAT('Employee ', p.emp_id)),
          p.emp_phone = COALESCE(e.emp_phone, '')
    `);
    console.log('✓ Updated payroll with employee names');
    
    // 3. Ensure projects table exists with all required columns
    console.log('3. Fixing projects table...');
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        project_name VARCHAR(255) NOT NULL,
        client_name VARCHAR(255) DEFAULT '',
        project_budget DECIMAL(15,2) DEFAULT 0,
        priority VARCHAR(50) DEFAULT 'Medium',
        project_handled_by VARCHAR(255) DEFAULT '',
        team_members TEXT,
        description TEXT,
        start_date DATE,
        end_date DATE,
        status VARCHAR(50) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Projects table created/updated');
    
    // 4. Ensure tasks table exists
    console.log('4. Fixing tasks table...');
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INT AUTO_INCREMENT PRIMARY KEY,
        project_id INT,
        task_name VARCHAR(255) NOT NULL,
        description TEXT,
        handled_by VARCHAR(255),
        status VARCHAR(50) DEFAULT 'Not Started',
        end_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
      )
    `);
    console.log('✓ Tasks table created/updated');
    
    // 5. Fix users table structure
    console.log('5. Fixing users table...');
    try {
      await connection.execute(`
        ALTER TABLE users 
        ADD COLUMN IF NOT EXISTS slno INT AUTO_INCREMENT PRIMARY KEY FIRST,
        ADD COLUMN IF NOT EXISTS emp_id VARCHAR(50) AFTER slno,
        ADD COLUMN IF NOT EXISTS emp_role VARCHAR(50) DEFAULT 'Employee' AFTER emp_id
      `);
      console.log('✓ Users table structure updated');
    } catch (err) {
      console.log('Note: Users table columns may already exist');
    }
    
    // 6. Insert sample user if needed
    console.log('6. Checking for sample users...');
    const [userCount] = await connection.execute('SELECT COUNT(*) as count FROM users');
    if (userCount[0].count === 0) {
      await connection.execute(`
        INSERT INTO users (name, email, emp_id, emp_role, photo, password) 
        VALUES 
        ('Employee User', 'employee@demo.com', 'ES012', 'Employee', NULL, 'emp123'),
        ('Admin User', 'admin@demo.com', 'AD001', 'Admin', NULL, 'admin123'),
        ('Super Admin', 'superadmin@demo.com', 'SA001', 'Super Admin', NULL, 'super123')
      `);
      console.log('✓ Sample users inserted');
    }
    
    console.log('🎉 All database fixes completed successfully!');
    
  } catch (error) {
    console.error('❌ Error fixing database:', error);
    throw error;
  } finally {
    connection.release();
  }
}

// Run the fixes
fixDatabaseIssues()
  .then(() => {
    console.log('Database fixes completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed to fix database:', error);
    process.exit(1);
  });
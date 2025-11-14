import mysql from 'mysql2/promise';

// Create connection pool using your existing database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Dheeraj24',
  database: 'hrms_system',  // Using your existing database
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection on startup
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Successfully connected to hrms_system database');
    connection.release();
  } catch (error) {
    console.error('Error connecting to database:', error);
    throw error;
  }
})();

// Test the connection and create tables
const initializeDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Database connection established successfully');
    
    // Create users table if it doesn't exist
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        employee_id VARCHAR(50) UNIQUE,
        profile_photo LONGBLOB,
        password VARCHAR(255) NOT NULL,
        emp_role VARCHAR(50) DEFAULT 'Employee',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('Users table created/verified successfully');
    
    // Create employees table if it doesn't exist
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS employees (
        emp_id VARCHAR(50) PRIMARY KEY,
        emp_name VARCHAR(255) NOT NULL,
        emp_email VARCHAR(255),
        emp_phone VARCHAR(20),
        emp_address TEXT,
        emp_dob DATE,
        emp_blood_group VARCHAR(10),
        joining_date DATE,
        login_email VARCHAR(255) UNIQUE,
        login_password VARCHAR(255),
        emp_role VARCHAR(50) DEFAULT 'employee',
        status TINYINT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('Employees table created/verified successfully');
    
    // Create attendance table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        employee_id VARCHAR(50) NOT NULL,
        date DATE NOT NULL,
        check_in_time TIME,
        check_out_time TIME,
        total_hours DECIMAL(4,2),
        status VARCHAR(20) DEFAULT 'Present',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_employee_date (employee_id, date)
      )
    `);
    console.log('Attendance table created/verified successfully');

    // Insert sample user if table is empty
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM users');
    if (rows[0].count === 0) {
      await connection.execute(`
        INSERT INTO users (name, email, profile_photo, password, emp_role) 
        VALUES ('John Doe', 'john.doe@company.com', '', 'password123', 'Employee')
      `);
      console.log('Sample user inserted successfully');
    }

    // Add sample attendance data if empty
    const [attendanceRows] = await connection.execute('SELECT COUNT(*) as count FROM attendance');
    if (attendanceRows[0].count === 0) {
      const sampleAttendance = [
        ['EMP001', '2025-01-10', '09:00:00', '17:30:00', 8.5, 'Present'],
        ['EMP002', '2025-01-10', '09:15:00', '17:45:00', 8.5, 'Present'],
        ['EMP003', '2025-01-10', '09:30:00', '18:00:00', 8.5, 'Present'],
        ['EMP001', '2025-01-09', '09:00:00', '17:30:00', 8.5, 'Present'],
        ['EMP002', '2025-01-09', '09:10:00', '17:40:00', 8.5, 'Present']
      ];
      
      for (const data of sampleAttendance) {
        await connection.execute(`
          INSERT INTO attendance (employee_id, date, check_in_time, check_out_time, total_hours, status)
          VALUES (?, ?, ?, ?, ?, ?)
        `, data);
      }
      console.log('Sample attendance data inserted successfully');
    }
    
    connection.release();
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    return false;
  }
};

initializeDatabase().then(result => {
  console.log('✓ Database initialization completed successfully');
}).catch(err => {
  console.error('✗ Fatal error during database initialization:', err);
  process.exit(1);
});

console.log('Database initialization request sent');

export default pool;
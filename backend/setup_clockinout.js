import mysql from 'mysql2/promise';
import fs from 'fs';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Dheeraj24',
  database: 'hrms_system',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function setupClockInOut() {
  try {
    const connection = await pool.getConnection();
    console.log('Connected to database');

    // Read and execute the SQL file
    const sql = fs.readFileSync('./create_clockinout_table.sql', 'utf8');
    const statements = sql.split(';').filter(stmt => stmt.trim());

    for (const statement of statements) {
      if (statement.trim()) {
        await connection.execute(statement);
        console.log('Executed SQL statement');
      }
    }

    console.log('✓ ClockInOut table created and populated with 40 records');
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('Error setting up clockinout table:', error);
    process.exit(1);
  }
}

setupClockInOut();
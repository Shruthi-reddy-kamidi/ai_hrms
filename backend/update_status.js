import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Dheeraj24',
  database: 'hrms_system'
});

try {
  // First expand the status column
  await connection.execute('ALTER TABLE clockinout MODIFY COLUMN status VARCHAR(20)');
  console.log('Column expanded');
  
  // Update clockinout status based on total_hours
  const updateQuery = `
    UPDATE clockinout 
    SET status = CASE 
      WHEN clock_in IS NULL AND clock_out IS NULL THEN 'Absent'
      WHEN clock_in IS NOT NULL AND clock_out IS NOT NULL AND total_hours >= 8 THEN 'Present'
      WHEN clock_in IS NOT NULL AND clock_out IS NOT NULL AND total_hours < 8 THEN 'Half Day'
      ELSE 'Absent'
    END
  `;
  
  const [result] = await connection.execute(updateQuery);
  console.log(`Updated ${result.affectedRows} records`);
  
  // Show status distribution
  const [stats] = await connection.execute('SELECT status, COUNT(*) as count FROM clockinout GROUP BY status');
  console.log('Status distribution:', stats);
  
} catch (error) {
  console.error('Error:', error);
} finally {
  await connection.end();
}
import pool from './db.js';

async function populateAllTables() {
  try {
    console.log('🚀 Starting data population...');

    // Clear existing data
    await pool.execute('DELETE FROM clockinout');
    await pool.execute('DELETE FROM attendance');
    await pool.execute('DELETE FROM leave_history');
    await pool.execute('DELETE FROM payroll');
    await pool.execute('DELETE FROM tasks');
    await pool.execute('DELETE FROM projects');
    console.log('✅ Cleared existing data');

    // Insert Projects (10 records) and get their IDs
    const projects = [
      ['E-Commerce Platform', 'Complete online shopping platform', '2024-01-15', '2024-06-30'],
      ['Mobile Banking App', 'Secure mobile banking application', '2024-02-01', '2024-08-15'],
      ['CRM System', 'Customer relationship management system', '2024-03-10', '2024-09-20'],
      ['Inventory Management', 'Warehouse inventory tracking system', '2024-04-05', '2024-10-30'],
      ['HR Portal', 'Employee self-service portal', '2024-05-20', '2024-11-15'],
      ['Analytics Dashboard', 'Business intelligence dashboard', '2024-06-01', '2024-12-31'],
      ['Security Audit', 'Automated security scanning system', '2024-07-15', '2025-01-30'],
      ['Cloud Migration', 'Legacy systems cloud migration', '2024-08-01', '2025-03-15'],
      ['API Gateway', 'Centralized API management system', '2024-09-10', '2025-02-28'],
      ['ML Platform', 'AI/ML model training platform', '2024-10-01', '2025-05-30']
    ];

    const projectIds = [];
    for (const project of projects) {
      const [result] = await pool.execute(
        'INSERT INTO projects (project_name, description, start_date, end_date) VALUES (?, ?, ?, ?)',
        project
      );
      projectIds.push(result.insertId);
    }
    console.log('✅ Inserted 10 projects');

    // Insert Tasks (30 records) using actual project IDs
    const taskTemplates = [
      [0, 'Frontend Development', 'Develop responsive UI using React', 'ES001', 'Completed', '2024-03-15'],
      [0, 'Payment Integration', 'Integrate payment gateways', 'ES002', 'Completed', '2024-04-30'],
      [0, 'Testing & Deployment', 'Testing and production deployment', 'ES003', 'Completed', '2024-06-15'],
      [1, 'iOS App Development', 'Native iOS application', 'ES004', 'Completed', '2024-05-20'],
      [1, 'Android App Development', 'Native Android application', 'ES005', 'Completed', '2024-06-10'],
      [1, 'Security Implementation', 'Biometric authentication', 'ES006', 'Completed', '2024-07-30'],
      [2, 'Database Design', 'CRM database schema design', 'ES007', 'Completed', '2024-06-15'],
      [2, 'Lead Management', 'Lead tracking features', 'ES008', 'In Progress', '2024-08-30'],
      [2, 'Reporting Dashboard', 'Sales analytics dashboard', 'ES009', 'Not Started', '2024-09-15'],
      [3, 'Barcode Scanner', 'Barcode scanning integration', 'ES010', 'In Progress', '2024-08-15'],
      [3, 'Stock Management', 'Stock level monitoring', 'ES011', 'In Progress', '2024-09-30'],
      [3, 'Supplier Integration', 'Supplier API connections', 'ES001', 'Not Started', '2024-10-20'],
      [4, 'Employee Portal UI', 'Employee self-service interface', 'ES002', 'In Progress', '2024-09-10'],
      [4, 'Leave Management', 'Leave application workflow', 'ES003', 'In Progress', '2024-10-05'],
      [4, 'Payroll Integration', 'Payroll system connection', 'ES004', 'Not Started', '2024-11-01'],
      [5, 'Data Pipeline Setup', 'ETL processes configuration', 'ES005', 'In Progress', '2024-10-15'],
      [5, 'Visualization Components', 'Interactive charts development', 'ES006', 'In Progress', '2024-11-30'],
      [5, 'Real-time Updates', 'Live data streaming', 'ES007', 'Not Started', '2024-12-15'],
      [6, 'Vulnerability Scanner', 'Security scanning tools', 'ES008', 'In Progress', '2024-11-20'],
      [6, 'Compliance Reporting', 'Security compliance reports', 'ES009', 'Not Started', '2024-12-30'],
      [6, 'Penetration Testing', 'Security testing', 'ES010', 'Not Started', '2025-01-15'],
      [7, 'Infrastructure Assessment', 'Cloud readiness analysis', 'ES011', 'In Progress', '2024-11-30'],
      [7, 'Migration Strategy', 'Phased migration planning', 'ES001', 'Not Started', '2025-01-15'],
      [7, 'Cloud Deployment', 'Cloud infrastructure deployment', 'ES002', 'Not Started', '2025-02-28'],
      [8, 'API Documentation', 'Comprehensive API docs', 'ES003', 'In Progress', '2024-12-20'],
      [8, 'Rate Limiting', 'API rate limiting implementation', 'ES004', 'Not Started', '2025-01-30'],
      [8, 'Monitoring Setup', 'API monitoring configuration', 'ES005', 'Not Started', '2025-02-15'],
      [9, 'Model Training Pipeline', 'ML model training automation', 'ES006', 'Not Started', '2025-01-15'],
      [9, 'Feature Engineering', 'Feature extraction development', 'ES007', 'Not Started', '2025-03-01'],
      [9, 'Model Deployment', 'Production model deployment', 'ES008', 'Not Started', '2025-04-30']
    ];

    for (const taskTemplate of taskTemplates) {
      const task = [projectIds[taskTemplate[0]], ...taskTemplate.slice(1)];
      await pool.execute(
        'INSERT INTO tasks (project_id, task_name, description, handled_by, status, end_date) VALUES (?, ?, ?, ?, ?, ?)',
        task
      );
    }
    console.log('✅ Inserted 30 tasks');

    // Insert Payroll (11 records - 1 per employee)
    const payrolls = [
      ['ES001', 75000, 7500, 15000, 5000, 2000, 8500],
      ['ES002', 68000, 6800, 13600, 4500, 1800, 7200],
      ['ES003', 82000, 8200, 16400, 6000, 2500, 9800],
      ['ES004', 71000, 7100, 14200, 4800, 2100, 8000],
      ['ES005', 79000, 7900, 15800, 5500, 2300, 9200],
      ['ES006', 65000, 6500, 13000, 4200, 1700, 6900],
      ['ES007', 88000, 8800, 17600, 6500, 2800, 10500],
      ['ES008', 73000, 7300, 14600, 5000, 2200, 8300],
      ['ES009', 76000, 7600, 15200, 5200, 2400, 8700],
      ['ES010', 69000, 6900, 13800, 4600, 1900, 7400],
      ['ES011', 84000, 8400, 16800, 6200, 2600, 9900]
    ];

    for (const payroll of payrolls) {
      await pool.execute(
        'INSERT INTO payroll (emp_id, basic_salary, da, hra, allowances, other_earnings, deductions) VALUES (?, ?, ?, ?, ?, ?, ?)',
        payroll
      );
    }
    console.log('✅ Inserted 11 payroll records');

    // Insert Attendance (25 records)
    const attendances = [
      ['ES001', '2024-11-01', 'Present', '09:00:00', '18:00:00', 8.0],
      ['ES002', '2024-11-01', 'Present', '09:15:00', '18:15:00', 8.0],
      ['ES003', '2024-11-01', 'Present', '08:45:00', '17:45:00', 8.0],
      ['ES004', '2024-11-01', 'Absent', '00:00:00', '00:00:00', 0.0],
      ['ES005', '2024-11-01', 'Present', '09:30:00', '18:30:00', 8.0],
      ['ES001', '2024-11-04', 'Present', '09:05:00', '18:05:00', 8.0],
      ['ES002', '2024-11-04', 'Present', '09:10:00', '18:10:00', 8.0],
      ['ES003', '2024-11-04', 'Present', '08:50:00', '17:50:00', 8.0],
      ['ES004', '2024-11-04', 'Present', '09:20:00', '18:20:00', 8.0],
      ['ES005', '2024-11-04', 'Present', '09:25:00', '18:25:00', 8.0],
      ['ES006', '2024-11-05', 'Present', '09:00:00', '18:00:00', 8.0],
      ['ES007', '2024-11-05', 'Present', '08:55:00', '17:55:00', 8.0],
      ['ES008', '2024-11-05', 'Present', '09:35:00', '18:35:00', 8.0],
      ['ES009', '2024-11-05', 'Present', '09:40:00', '18:40:00', 8.0],
      ['ES010', '2024-11-05', 'Present', '09:15:00', '18:15:00', 8.0],
      ['ES011', '2024-11-06', 'Present', '09:10:00', '18:10:00', 8.0],
      ['ES001', '2024-11-07', 'Present', '09:00:00', '18:00:00', 8.0],
      ['ES002', '2024-11-07', 'Present', '09:20:00', '18:20:00', 8.0],
      ['ES003', '2024-11-07', 'Present', '08:40:00', '17:40:00', 8.0],
      ['ES004', '2024-11-07', 'Present', '09:30:00', '18:30:00', 8.0],
      ['ES005', '2024-11-08', 'Present', '09:15:00', '18:15:00', 8.0],
      ['ES006', '2024-11-08', 'Present', '09:05:00', '18:05:00', 8.0],
      ['ES007', '2024-11-08', 'Present', '08:50:00', '17:50:00', 8.0],
      ['ES008', '2024-11-08', 'Present', '09:25:00', '18:25:00', 8.0],
      ['ES009', '2024-11-08', 'Present', '09:35:00', '18:35:00', 8.0]
    ];

    for (const attendance of attendances) {
      await pool.execute(
        'INSERT INTO attendance (emp_id, date, status, clock_in_time, clock_out_time, total_hours) VALUES (?, ?, ?, ?, ?, ?)',
        attendance
      );
    }
    console.log('✅ Inserted 25 attendance records');

    // Insert Clock In/Out (25 records)
    const clockRecords = [
      ['ES001', '2024-11-01 09:00:00', '2024-11-01 18:00:00', 8.0, '2024-11-01'],
      ['ES002', '2024-11-01 09:15:00', '2024-11-01 18:15:00', 8.0, '2024-11-01'],
      ['ES003', '2024-11-01 08:45:00', '2024-11-01 17:45:00', 8.0, '2024-11-01'],
      ['ES005', '2024-11-01 09:30:00', '2024-11-01 18:30:00', 8.0, '2024-11-01'],
      ['ES001', '2024-11-04 09:05:00', '2024-11-04 18:05:00', 8.0, '2024-11-04'],
      ['ES002', '2024-11-04 09:10:00', '2024-11-04 18:10:00', 8.0, '2024-11-04'],
      ['ES003', '2024-11-04 08:50:00', '2024-11-04 17:50:00', 8.0, '2024-11-04'],
      ['ES004', '2024-11-04 09:20:00', '2024-11-04 18:20:00', 8.0, '2024-11-04'],
      ['ES005', '2024-11-04 09:25:00', '2024-11-04 18:25:00', 8.0, '2024-11-04'],
      ['ES006', '2024-11-05 09:00:00', '2024-11-05 18:00:00', 8.0, '2024-11-05'],
      ['ES007', '2024-11-05 08:55:00', '2024-11-05 17:55:00', 8.0, '2024-11-05'],
      ['ES008', '2024-11-05 09:35:00', '2024-11-05 18:35:00', 8.0, '2024-11-05'],
      ['ES009', '2024-11-05 09:40:00', '2024-11-05 18:40:00', 8.0, '2024-11-05'],
      ['ES010', '2024-11-05 09:15:00', '2024-11-05 18:15:00', 8.0, '2024-11-05'],
      ['ES011', '2024-11-06 09:10:00', '2024-11-06 18:10:00', 8.0, '2024-11-06'],
      ['ES001', '2024-11-07 09:00:00', '2024-11-07 18:00:00', 8.0, '2024-11-07'],
      ['ES002', '2024-11-07 09:20:00', '2024-11-07 18:20:00', 8.0, '2024-11-07'],
      ['ES003', '2024-11-07 08:40:00', '2024-11-07 17:40:00', 8.0, '2024-11-07'],
      ['ES004', '2024-11-07 09:30:00', '2024-11-07 18:30:00', 8.0, '2024-11-07'],
      ['ES005', '2024-11-08 09:15:00', '2024-11-08 18:15:00', 8.0, '2024-11-08'],
      ['ES006', '2024-11-08 09:05:00', '2024-11-08 18:05:00', 8.0, '2024-11-08'],
      ['ES007', '2024-11-08 08:50:00', '2024-11-08 17:50:00', 8.0, '2024-11-08'],
      ['ES008', '2024-11-08 09:25:00', '2024-11-08 18:25:00', 8.0, '2024-11-08'],
      ['ES009', '2024-11-08 09:35:00', '2024-11-08 18:35:00', 8.0, '2024-11-08'],
      ['ES010', '2024-11-11 09:00:00', '2024-11-11 18:00:00', 8.0, '2024-11-11']
    ];

    for (const clock of clockRecords) {
      await pool.execute(
        'INSERT INTO clockinout (emp_id, clock_in, clock_out, total_hours, date) VALUES (?, ?, ?, ?, ?)',
        clock
      );
    }
    console.log('✅ Inserted 25 clock in/out records');

    // Insert Leave History (35 records)
    const leaves = [
      ['ES001', 'Annual Leave', '2024-01-15', '2024-01-19', 'Family vacation to Goa', 'Approved'],
      ['ES002', 'Sick Leave', '2024-01-22', '2024-01-24', 'Fever and cold symptoms', 'Approved'],
      ['ES003', 'Annual Leave', '2024-02-05', '2024-02-09', 'Wedding ceremony attendance', 'Approved'],
      ['ES004', 'Maternity Leave', '2024-02-15', '2024-05-15', 'Maternity leave for childbirth', 'Approved'],
      ['ES005', 'Annual Leave', '2024-03-01', '2024-03-03', 'Personal work in hometown', 'Approved'],
      ['ES006', 'Sick Leave', '2024-03-10', '2024-03-12', 'Food poisoning recovery', 'Approved'],
      ['ES007', 'Annual Leave', '2024-03-20', '2024-03-22', 'House shifting activities', 'Approved'],
      ['ES008', 'Casual Leave', '2024-04-02', '2024-04-02', 'Bank work and documentation', 'Approved'],
      ['ES009', 'Annual Leave', '2024-04-15', '2024-04-19', 'Trip to Kerala backwaters', 'Approved'],
      ['ES010', 'Sick Leave', '2024-04-25', '2024-04-26', 'Dental treatment procedure', 'Approved'],
      ['ES011', 'Annual Leave', '2024-05-01', '2024-05-03', 'Festival celebration at home', 'Approved'],
      ['ES001', 'Casual Leave', '2024-05-10', '2024-05-10', 'Vehicle servicing appointment', 'Approved'],
      ['ES002', 'Annual Leave', '2024-05-20', '2024-05-24', 'Cousin wedding in Delhi', 'Approved'],
      ['ES003', 'Sick Leave', '2024-06-05', '2024-06-07', 'Migraine and rest required', 'Approved'],
      ['ES005', 'Annual Leave', '2024-06-15', '2024-06-17', 'Parents anniversary celebration', 'Approved'],
      ['ES006', 'Casual Leave', '2024-06-25', '2024-06-25', 'Property registration work', 'Approved'],
      ['ES007', 'Annual Leave', '2024-07-01', '2024-07-05', 'Summer vacation with family', 'Approved'],
      ['ES008', 'Sick Leave', '2024-07-12', '2024-07-14', 'Back pain treatment', 'Approved'],
      ['ES009', 'Annual Leave', '2024-07-22', '2024-07-26', 'Hill station trip to Shimla', 'Approved'],
      ['ES010', 'Casual Leave', '2024-08-02', '2024-08-02', 'Passport renewal process', 'Approved'],
      ['ES011', 'Annual Leave', '2024-08-15', '2024-08-16', 'Independence Day celebration', 'Approved'],
      ['ES001', 'Sick Leave', '2024-08-25', '2024-08-27', 'Viral infection recovery', 'Approved'],
      ['ES002', 'Annual Leave', '2024-09-05', '2024-09-09', 'Ganesh festival celebration', 'Approved'],
      ['ES003', 'Casual Leave', '2024-09-15', '2024-09-15', 'School admission for child', 'Approved'],
      ['ES004', 'Annual Leave', '2024-09-25', '2024-09-27', 'Post maternity family time', 'Approved'],
      ['ES005', 'Sick Leave', '2024-10-05', '2024-10-06', 'Eye checkup and treatment', 'Approved'],
      ['ES006', 'Annual Leave', '2024-10-15', '2024-10-19', 'Diwali festival preparation', 'Approved'],
      ['ES007', 'Casual Leave', '2024-10-25', '2024-10-25', 'Car insurance renewal', 'Approved'],
      ['ES008', 'Annual Leave', '2024-11-01', '2024-11-03', 'Diwali celebration with family', 'Approved'],
      ['ES009', 'Sick Leave', '2024-11-10', '2024-11-11', 'Seasonal flu recovery', 'Approved'],
      ['ES010', 'Annual Leave', '2024-11-20', '2024-11-22', 'Brother wedding preparation', 'Pending'],
      ['ES011', 'Casual Leave', '2024-11-25', '2024-11-25', 'Medical checkup appointment', 'Pending'],
      ['ES001', 'Annual Leave', '2024-12-20', '2024-12-31', 'Year end vacation planning', 'Pending'],
      ['ES002', 'Casual Leave', '2024-12-24', '2024-12-24', 'Christmas celebration', 'Pending'],
      ['ES003', 'Annual Leave', '2024-12-26', '2024-12-30', 'New Year celebration trip', 'Pending']
    ];

    for (const leave of leaves) {
      await pool.execute(
        'INSERT INTO leave_history (emp_id, leave_type, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?, ?)',
        leave
      );
    }
    console.log('✅ Inserted 35 leave history records');

    console.log('\n🎉 All tables populated successfully!');
    console.log('📊 Data Summary:');
    console.log('   - Projects: 10 records');
    console.log('   - Tasks: 30 records');
    console.log('   - Payroll: 11 records (1 per employee)');
    console.log('   - Attendance: 25 records');
    console.log('   - Clock In/Out: 25 records');
    console.log('   - Leave History: 35 records');

  } catch (error) {
    console.error('❌ Error populating tables:', error);
  } finally {
    process.exit(0);
  }
}

populateAllTables();
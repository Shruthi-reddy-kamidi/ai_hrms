-- Populate all tables with comprehensive test data
-- Clear existing data first
DELETE FROM clockinout;
DELETE FROM attendance;
DELETE FROM leave_history;
DELETE FROM payroll;
DELETE FROM tasks;
DELETE FROM projects;

-- Insert 10 Projects
INSERT INTO projects (project_name, description, start_date, end_date, status) VALUES
('E-Commerce Platform', 'Complete online shopping platform with payment integration', '2024-01-15', '2024-06-30', 'completed'),
('Mobile Banking App', 'Secure mobile banking application for iOS and Android', '2024-02-01', '2024-08-15', 'completed'),
('CRM System', 'Customer relationship management system for sales team', '2024-03-10', '2024-09-20', 'active'),
('Inventory Management', 'Warehouse inventory tracking and management system', '2024-04-05', '2024-10-30', 'active'),
('HR Portal', 'Employee self-service portal with leave and payroll management', '2024-05-20', '2024-11-15', 'active'),
('Data Analytics Dashboard', 'Business intelligence dashboard with real-time reporting', '2024-06-01', '2024-12-31', 'active'),
('Security Audit System', 'Automated security scanning and vulnerability assessment', '2024-07-15', '2025-01-30', 'active'),
('Cloud Migration', 'Migration of legacy systems to cloud infrastructure', '2024-08-01', '2025-03-15', 'active'),
('API Gateway', 'Centralized API management and routing system', '2024-09-10', '2025-02-28', 'active'),
('Machine Learning Platform', 'AI/ML model training and deployment platform', '2024-10-01', '2025-05-30', 'planning');

-- Insert 30 Tasks (3 tasks per project)
INSERT INTO tasks (project_id, task_name, description, handled_by, status, end_date) VALUES
-- Project 1 tasks
(1, 'Frontend Development', 'Develop responsive user interface using React', 'ES001', 'Completed', '2024-03-15'),
(1, 'Payment Integration', 'Integrate Stripe and PayPal payment gateways', 'ES002', 'Completed', '2024-04-30'),
(1, 'Testing & Deployment', 'Comprehensive testing and production deployment', 'ES003', 'Completed', '2024-06-15'),

-- Project 2 tasks
(2, 'iOS App Development', 'Native iOS application development', 'ES004', 'Completed', '2024-05-20'),
(2, 'Android App Development', 'Native Android application development', 'ES005', 'Completed', '2024-06-10'),
(2, 'Security Implementation', 'Implement biometric authentication and encryption', 'ES006', 'Completed', '2024-07-30'),

-- Project 3 tasks
(3, 'Database Design', 'Design and implement CRM database schema', 'ES007', 'Completed', '2024-06-15'),
(3, 'Lead Management Module', 'Develop lead tracking and conversion features', 'ES008', 'In Progress', '2024-08-30'),
(3, 'Reporting Dashboard', 'Create sales analytics and reporting dashboard', 'ES009', 'Not Started', '2024-09-15'),

-- Project 4 tasks
(4, 'Barcode Scanner Integration', 'Implement barcode scanning for inventory tracking', 'ES010', 'In Progress', '2024-08-15'),
(4, 'Stock Management', 'Develop stock level monitoring and alerts', 'ES011', 'In Progress', '2024-09-30'),
(4, 'Supplier Integration', 'Connect with supplier APIs for automated ordering', 'ES001', 'Not Started', '2024-10-20'),

-- Project 5 tasks
(5, 'Employee Portal UI', 'Design and develop employee self-service interface', 'ES002', 'In Progress', '2024-09-10'),
(5, 'Leave Management System', 'Implement leave application and approval workflow', 'ES003', 'In Progress', '2024-10-05'),
(5, 'Payroll Integration', 'Connect with existing payroll system', 'ES004', 'Not Started', '2024-11-01'),

-- Project 6 tasks
(6, 'Data Pipeline Setup', 'Configure ETL processes for data ingestion', 'ES005', 'In Progress', '2024-10-15'),
(6, 'Visualization Components', 'Develop interactive charts and graphs', 'ES006', 'In Progress', '2024-11-30'),
(6, 'Real-time Updates', 'Implement live data streaming and updates', 'ES007', 'Not Started', '2024-12-15'),

-- Project 7 tasks
(7, 'Vulnerability Scanner', 'Develop automated security scanning tools', 'ES008', 'In Progress', '2024-11-20'),
(7, 'Compliance Reporting', 'Generate security compliance reports', 'ES009', 'Not Started', '2024-12-30'),
(7, 'Penetration Testing', 'Conduct comprehensive security testing', 'ES010', 'Not Started', '2025-01-15'),

-- Project 8 tasks
(8, 'Infrastructure Assessment', 'Analyze current systems for cloud readiness', 'ES011', 'In Progress', '2024-11-30'),
(8, 'Migration Strategy', 'Develop phased migration plan', 'ES001', 'Not Started', '2025-01-15'),
(8, 'Cloud Deployment', 'Deploy applications to cloud infrastructure', 'ES002', 'Not Started', '2025-02-28'),

-- Project 9 tasks
(9, 'API Documentation', 'Create comprehensive API documentation', 'ES003', 'In Progress', '2024-12-20'),
(9, 'Rate Limiting', 'Implement API rate limiting and throttling', 'ES004', 'Not Started', '2025-01-30'),
(9, 'Monitoring Setup', 'Configure API monitoring and alerting', 'ES005', 'Not Started', '2025-02-15'),

-- Project 10 tasks
(10, 'Model Training Pipeline', 'Setup automated ML model training pipeline', 'ES006', 'Not Started', '2025-01-15'),
(10, 'Feature Engineering', 'Develop feature extraction and preprocessing', 'ES007', 'Not Started', '2025-03-01'),
(10, 'Model Deployment', 'Deploy trained models to production environment', 'ES008', 'Not Started', '2025-04-30');

-- Insert Payroll records (1 for each employee)
INSERT INTO payroll (emp_id, basic_salary, da, hra, allowances, other_earnings, deductions, net_salary) VALUES
('ES001', 75000, 7500, 15000, 5000, 2000, 8500, 96000),
('ES002', 68000, 6800, 13600, 4500, 1800, 7200, 87500),
('ES003', 82000, 8200, 16400, 6000, 2500, 9800, 105300),
('ES004', 71000, 7100, 14200, 4800, 2100, 8000, 91200),
('ES005', 79000, 7900, 15800, 5500, 2300, 9200, 101300),
('ES006', 65000, 6500, 13000, 4200, 1700, 6900, 83500),
('ES007', 88000, 8800, 17600, 6500, 2800, 10500, 113200),
('ES008', 73000, 7300, 14600, 5000, 2200, 8300, 93800),
('ES009', 76000, 7600, 15200, 5200, 2400, 8700, 97700),
('ES010', 69000, 6900, 13800, 4600, 1900, 7400, 88800),
('ES011', 84000, 8400, 16800, 6200, 2600, 9900, 108100);

-- Insert 25 Attendance records (spread across employees and dates)
INSERT INTO attendance (emp_id, date, status, clock_in_time, clock_out_time, total_hours) VALUES
('ES001', '2024-11-01', 'Present', '09:00:00', '18:00:00', 8.0),
('ES002', '2024-11-01', 'Present', '09:15:00', '18:15:00', 8.0),
('ES003', '2024-11-01', 'Present', '08:45:00', '17:45:00', 8.0),
('ES004', '2024-11-01', 'Absent', '00:00:00', '00:00:00', 0.0),
('ES005', '2024-11-01', 'Present', '09:30:00', '18:30:00', 8.0),
('ES001', '2024-11-04', 'Present', '09:05:00', '18:05:00', 8.0),
('ES002', '2024-11-04', 'Present', '09:10:00', '18:10:00', 8.0),
('ES003', '2024-11-04', 'Present', '08:50:00', '17:50:00', 8.0),
('ES004', '2024-11-04', 'Present', '09:20:00', '18:20:00', 8.0),
('ES005', '2024-11-04', 'Present', '09:25:00', '18:25:00', 8.0),
('ES006', '2024-11-05', 'Present', '09:00:00', '18:00:00', 8.0),
('ES007', '2024-11-05', 'Present', '08:55:00', '17:55:00', 8.0),
('ES008', '2024-11-05', 'Present', '09:35:00', '18:35:00', 8.0),
('ES009', '2024-11-05', 'Present', '09:40:00', '18:40:00', 8.0),
('ES010', '2024-11-05', 'Present', '09:15:00', '18:15:00', 8.0),
('ES011', '2024-11-06', 'Present', '09:10:00', '18:10:00', 8.0),
('ES001', '2024-11-07', 'Present', '09:00:00', '18:00:00', 8.0),
('ES002', '2024-11-07', 'Present', '09:20:00', '18:20:00', 8.0),
('ES003', '2024-11-07', 'Present', '08:40:00', '17:40:00', 8.0),
('ES004', '2024-11-07', 'Present', '09:30:00', '18:30:00', 8.0),
('ES005', '2024-11-08', 'Present', '09:15:00', '18:15:00', 8.0),
('ES006', '2024-11-08', 'Present', '09:05:00', '18:05:00', 8.0),
('ES007', '2024-11-08', 'Present', '08:50:00', '17:50:00', 8.0),
('ES008', '2024-11-08', 'Present', '09:25:00', '18:25:00', 8.0),
('ES009', '2024-11-08', 'Present', '09:35:00', '18:35:00', 8.0);

-- Insert 25 Clock In/Out records
INSERT INTO clockinout (emp_id, clock_in, clock_out, total_hours, date, status) VALUES
('ES001', '2024-11-01 09:00:00', '2024-11-01 18:00:00', 8.0, '2024-11-01', 'Clocked Out'),
('ES002', '2024-11-01 09:15:00', '2024-11-01 18:15:00', 8.0, '2024-11-01', 'Clocked Out'),
('ES003', '2024-11-01 08:45:00', '2024-11-01 17:45:00', 8.0, '2024-11-01', 'Clocked Out'),
('ES005', '2024-11-01 09:30:00', '2024-11-01 18:30:00', 8.0, '2024-11-01', 'Clocked Out'),
('ES001', '2024-11-04 09:05:00', '2024-11-04 18:05:00', 8.0, '2024-11-04', 'Clocked Out'),
('ES002', '2024-11-04 09:10:00', '2024-11-04 18:10:00', 8.0, '2024-11-04', 'Clocked Out'),
('ES003', '2024-11-04 08:50:00', '2024-11-04 17:50:00', 8.0, '2024-11-04', 'Clocked Out'),
('ES004', '2024-11-04 09:20:00', '2024-11-04 18:20:00', 8.0, '2024-11-04', 'Clocked Out'),
('ES005', '2024-11-04 09:25:00', '2024-11-04 18:25:00', 8.0, '2024-11-04', 'Clocked Out'),
('ES006', '2024-11-05 09:00:00', '2024-11-05 18:00:00', 8.0, '2024-11-05', 'Clocked Out'),
('ES007', '2024-11-05 08:55:00', '2024-11-05 17:55:00', 8.0, '2024-11-05', 'Clocked Out'),
('ES008', '2024-11-05 09:35:00', '2024-11-05 18:35:00', 8.0, '2024-11-05', 'Clocked Out'),
('ES009', '2024-11-05 09:40:00', '2024-11-05 18:40:00', 8.0, '2024-11-05', 'Clocked Out'),
('ES010', '2024-11-05 09:15:00', '2024-11-05 18:15:00', 8.0, '2024-11-05', 'Clocked Out'),
('ES011', '2024-11-06 09:10:00', '2024-11-06 18:10:00', 8.0, '2024-11-06', 'Clocked Out'),
('ES001', '2024-11-07 09:00:00', '2024-11-07 18:00:00', 8.0, '2024-11-07', 'Clocked Out'),
('ES002', '2024-11-07 09:20:00', '2024-11-07 18:20:00', 8.0, '2024-11-07', 'Clocked Out'),
('ES003', '2024-11-07 08:40:00', '2024-11-07 17:40:00', 8.0, '2024-11-07', 'Clocked Out'),
('ES004', '2024-11-07 09:30:00', '2024-11-07 18:30:00', 8.0, '2024-11-07', 'Clocked Out'),
('ES005', '2024-11-08 09:15:00', '2024-11-08 18:15:00', 8.0, '2024-11-08', 'Clocked Out'),
('ES006', '2024-11-08 09:05:00', '2024-11-08 18:05:00', 8.0, '2024-11-08', 'Clocked Out'),
('ES007', '2024-11-08 08:50:00', '2024-11-08 17:50:00', 8.0, '2024-11-08', 'Clocked Out'),
('ES008', '2024-11-08 09:25:00', '2024-11-08 18:25:00', 8.0, '2024-11-08', 'Clocked Out'),
('ES009', '2024-11-08 09:35:00', '2024-11-08 18:35:00', 8.0, '2024-11-08', 'Clocked Out'),
('ES010', '2024-11-11 09:00:00', '2024-11-11 18:00:00', 8.0, '2024-11-11', 'Clocked Out');

-- Insert 35 Leave History records
INSERT INTO leave_history (emp_id, leave_type, start_date, end_date, reason, status) VALUES
('ES001', 'Annual Leave', '2024-01-15', '2024-01-19', 'Family vacation to Goa', 'Approved'),
('ES002', 'Sick Leave', '2024-01-22', '2024-01-24', 'Fever and cold symptoms', 'Approved'),
('ES003', 'Annual Leave', '2024-02-05', '2024-02-09', 'Wedding ceremony attendance', 'Approved'),
('ES004', 'Maternity Leave', '2024-02-15', '2024-05-15', 'Maternity leave for childbirth', 'Approved'),
('ES005', 'Annual Leave', '2024-03-01', '2024-03-03', 'Personal work in hometown', 'Approved'),
('ES006', 'Sick Leave', '2024-03-10', '2024-03-12', 'Food poisoning recovery', 'Approved'),
('ES007', 'Annual Leave', '2024-03-20', '2024-03-22', 'House shifting activities', 'Approved'),
('ES008', 'Casual Leave', '2024-04-02', '2024-04-02', 'Bank work and documentation', 'Approved'),
('ES009', 'Annual Leave', '2024-04-15', '2024-04-19', 'Trip to Kerala backwaters', 'Approved'),
('ES010', 'Sick Leave', '2024-04-25', '2024-04-26', 'Dental treatment procedure', 'Approved'),
('ES011', 'Annual Leave', '2024-05-01', '2024-05-03', 'Festival celebration at home', 'Approved'),
('ES001', 'Casual Leave', '2024-05-10', '2024-05-10', 'Vehicle servicing appointment', 'Approved'),
('ES002', 'Annual Leave', '2024-05-20', '2024-05-24', 'Cousin wedding in Delhi', 'Approved'),
('ES003', 'Sick Leave', '2024-06-05', '2024-06-07', 'Migraine and rest required', 'Approved'),
('ES005', 'Annual Leave', '2024-06-15', '2024-06-17', 'Parents anniversary celebration', 'Approved'),
('ES006', 'Casual Leave', '2024-06-25', '2024-06-25', 'Property registration work', 'Approved'),
('ES007', 'Annual Leave', '2024-07-01', '2024-07-05', 'Summer vacation with family', 'Approved'),
('ES008', 'Sick Leave', '2024-07-12', '2024-07-14', 'Back pain treatment', 'Approved'),
('ES009', 'Annual Leave', '2024-07-22', '2024-07-26', 'Hill station trip to Shimla', 'Approved'),
('ES010', 'Casual Leave', '2024-08-02', '2024-08-02', 'Passport renewal process', 'Approved'),
('ES011', 'Annual Leave', '2024-08-15', '2024-08-16', 'Independence Day celebration', 'Approved'),
('ES001', 'Sick Leave', '2024-08-25', '2024-08-27', 'Viral infection recovery', 'Approved'),
('ES002', 'Annual Leave', '2024-09-05', '2024-09-09', 'Ganesh festival celebration', 'Approved'),
('ES003', 'Casual Leave', '2024-09-15', '2024-09-15', 'School admission for child', 'Approved'),
('ES004', 'Annual Leave', '2024-09-25', '2024-09-27', 'Post maternity family time', 'Approved'),
('ES005', 'Sick Leave', '2024-10-05', '2024-10-06', 'Eye checkup and treatment', 'Approved'),
('ES006', 'Annual Leave', '2024-10-15', '2024-10-19', 'Diwali festival preparation', 'Approved'),
('ES007', 'Casual Leave', '2024-10-25', '2024-10-25', 'Car insurance renewal', 'Approved'),
('ES008', 'Annual Leave', '2024-11-01', '2024-11-03', 'Diwali celebration with family', 'Approved'),
('ES009', 'Sick Leave', '2024-11-10', '2024-11-11', 'Seasonal flu recovery', 'Approved'),
('ES010', 'Annual Leave', '2024-11-20', '2024-11-22', 'Brother wedding preparation', 'Pending'),
('ES011', 'Casual Leave', '2024-11-25', '2024-11-25', 'Medical checkup appointment', 'Pending'),
('ES001', 'Annual Leave', '2024-12-20', '2024-12-31', 'Year end vacation planning', 'Pending'),
('ES002', 'Casual Leave', '2024-12-24', '2024-12-24', 'Christmas celebration', 'Pending'),
('ES003', 'Annual Leave', '2024-12-26', '2024-12-30', 'New Year celebration trip', 'Pending');

SELECT 'Data population completed successfully!' as message;
-- Create missing tables for Super Admin Dashboard
-- Run this in MySQL to set up the database schema

-- 1. Leave History Table
CREATE TABLE IF NOT EXISTS leave_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id VARCHAR(50) NOT NULL,
  leave_type VARCHAR(50) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(emp_id)
);

-- 2. Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id VARCHAR(50) NOT NULL,
  attendance_date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'present',
  check_in_time TIME,
  check_out_time TIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(emp_id),
  UNIQUE KEY unique_emp_date (employee_id, attendance_date)
);

-- 3. Clock In/Out Table
CREATE TABLE IF NOT EXISTS clockinout (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id VARCHAR(50) NOT NULL,
  clock_in_time DATETIME,
  clock_out_time DATETIME,
  work_hours DECIMAL(5,2),
  break_time INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(emp_id)
);

-- 4. Payroll Table
CREATE TABLE IF NOT EXISTS payroll (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id VARCHAR(50) NOT NULL,
  basic_salary DECIMAL(12,2),
  da DECIMAL(12,2) DEFAULT 0,
  hra DECIMAL(12,2) DEFAULT 0,
  allowances DECIMAL(12,2) DEFAULT 0,
  other_earnings DECIMAL(12,2) DEFAULT 0,
  deductions DECIMAL(12,2) DEFAULT 0,
  net_salary DECIMAL(12,2),
  month INT,
  year INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(emp_id),
  UNIQUE KEY unique_emp_month (employee_id, month, year)
);

-- 5. Tasks Table (if not exists)
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT,
  task_name VARCHAR(255) NOT NULL,
  description TEXT,
  assigned_to VARCHAR(50),
  status VARCHAR(50) DEFAULT 'pending',
  due_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (assigned_to) REFERENCES employees(emp_id)
);

-- Create indexes for better query performance
CREATE INDEX idx_leave_employee ON leave_history(employee_id);
CREATE INDEX idx_leave_status ON leave_history(status);
CREATE INDEX idx_attendance_employee ON attendance(employee_id);
CREATE INDEX idx_attendance_date ON attendance(attendance_date);
CREATE INDEX idx_clockinout_employee ON clockinout(employee_id);
CREATE INDEX idx_payroll_employee ON payroll(employee_id);
CREATE INDEX idx_payroll_month_year ON payroll(month, year);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to);

-- Insert sample data for testing

-- Sample Leave History
INSERT INTO leave_history (employee_id, leave_type, start_date, end_date, reason, status) VALUES
('ES001', 'Annual', '2025-11-15', '2025-11-20', 'Vacation', 'approved'),
('ES002', 'Sick', '2025-11-10', '2025-11-12', 'Medical', 'pending'),
('ES003', 'Casual', '2025-11-22', '2025-11-22', 'Personal', 'approved');

-- Sample Attendance
INSERT INTO attendance (employee_id, attendance_date, status, check_in_time, check_out_time) VALUES
('ES001', '2025-11-13', 'present', '09:00:00', '18:00:00'),
('ES002', '2025-11-13', 'present', '09:30:00', '17:45:00'),
('ES003', '2025-11-13', 'absent', NULL, NULL);

-- Sample Clock In/Out
INSERT INTO clockinout (employee_id, clock_in_time, clock_out_time, work_hours, break_time) VALUES
('ES001', '2025-11-13 09:00:00', '2025-11-13 18:00:00', 9, 1),
('ES002', '2025-11-13 09:30:00', '2025-11-13 17:45:00', 8.25, 0.5);

-- Sample Payroll
INSERT INTO payroll (employee_id, basic_salary, da, hra, allowances, deductions, net_salary, month, year) VALUES
('ES001', 50000, 5000, 8000, 2000, 5000, 60000, 11, 2025),
('ES002', 45000, 4500, 7200, 1800, 4500, 54000, 11, 2025),
('ES003', 55000, 5500, 8800, 2200, 5500, 66000, 11, 2025);

COMMIT;

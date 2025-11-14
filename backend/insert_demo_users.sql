USE hrms_system;

-- Insert demo users with specific IDs
INSERT IGNORE INTO users (id, name, email, employee_id, password, emp_role) VALUES 
(1, 'Super Admin', 'superadmin@demo.com', 'EMP001', 'super123', 'superadmin'),
(2, 'Admin User', 'admin@demo.com', 'EMP002', 'admin123', 'admin'),
(3, 'Employee User', 'employee@demo.com', 'EMP003', 'emp123', 'employee');
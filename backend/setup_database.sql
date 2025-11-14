-- Create database if not exists
CREATE DATABASE IF NOT EXISTS hrms_system;
USE hrms_system;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  photo TEXT,
  password VARCHAR(255) NOT NULL,
  emp_role VARCHAR(50) DEFAULT 'Employee',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create employees table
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
);

-- Insert sample data
INSERT IGNORE INTO users (name, email, password, emp_role) VALUES 
('Super Admin', 'superadmin@demo.com', 'super123', 'superadmin'),
('Admin User', 'admin@demo.com', 'admin123', 'admin'),
('Employee User', 'employee@demo.com', 'emp123', 'employee');

INSERT IGNORE INTO employees (emp_id, emp_name, emp_email, login_email, login_password, emp_role) VALUES 
('EMP001', 'John Doe', 'john@company.com', 'john@company.com', 'password123', 'employee'),
('EMP002', 'Jane Smith', 'jane@company.com', 'jane@company.com', 'password123', 'employee');
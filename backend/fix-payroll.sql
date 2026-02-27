-- Fix payroll table by adding employee names
UPDATE payroll p 
LEFT JOIN employees e ON p.emp_id = e.emp_id 
SET p.emp_name = COALESCE(e.emp_name, CONCAT('Employee ', p.emp_id)),
    p.emp_phone = COALESCE(e.emp_phone, '');

-- If emp_name column doesn't exist, add it
ALTER TABLE payroll ADD COLUMN IF NOT EXISTS emp_name VARCHAR(255) AFTER emp_id;
ALTER TABLE payroll ADD COLUMN IF NOT EXISTS emp_phone VARCHAR(20) AFTER emp_name;

-- Update with employee data
UPDATE payroll p 
LEFT JOIN employees e ON p.emp_id = e.emp_id 
SET p.emp_name = COALESCE(e.emp_name, CONCAT('Employee ', p.emp_id)),
    p.emp_phone = COALESCE(e.emp_phone, '');
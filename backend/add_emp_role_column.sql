-- Add emp_role column to employees table
ALTER TABLE employees ADD COLUMN emp_role VARCHAR(50) DEFAULT 'Employee';

-- Update existing records to have a default role
UPDATE employees SET emp_role = 'Employee' WHERE emp_role IS NULL;
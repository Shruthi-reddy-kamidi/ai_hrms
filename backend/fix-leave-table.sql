-- Fix leave_history table structure
-- Remove incorrect columns that should come from employees table via JOIN

ALTER TABLE leave_history DROP COLUMN emp_name;
ALTER TABLE leave_history DROP COLUMN emp_phone;

-- Ensure the table has the correct structure
-- The table should only have: id, emp_id, leave_type, start_date, end_date, reason, status, created_at, updated_at
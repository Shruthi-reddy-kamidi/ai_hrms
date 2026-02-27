-- Check Database Schema for Super Admin Tables

-- Check leave_history columns
DESCRIBE leave_history;
DESCRIBE attendance;
DESCRIBE clockinout;
DESCRIBE payroll;
DESCRIBE tasks;

-- Sample data
SELECT * FROM leave_history LIMIT 1;
SELECT * FROM attendance LIMIT 1;
SELECT * FROM clockinout LIMIT 1;
SELECT * FROM payroll LIMIT 1;
SELECT * FROM tasks LIMIT 1;

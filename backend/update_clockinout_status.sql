-- Update clockinout table status to have Present, Absent, Half Day
-- Run this in MySQL command line or MySQL Workbench

USE hrms_system;

-- Update status based on conditions:
-- Present: Has both clock_in and clock_out with 8+ hours
-- Half Day: Has both clock_in and clock_out with less than 8 hours
-- Absent: No clock_in or clock_out

UPDATE clockinout 
SET status = CASE 
    WHEN clock_in IS NULL AND clock_out IS NULL THEN 'Absent'
    WHEN clock_in IS NOT NULL AND clock_out IS NOT NULL AND total_hours >= 8 THEN 'Present'
    WHEN clock_in IS NOT NULL AND clock_out IS NOT NULL AND total_hours < 8 THEN 'Half Day'
    ELSE 'Absent'
END;

-- Verify the update
SELECT status, COUNT(*) as count FROM clockinout GROUP BY status;

-- Show sample records
SELECT id, emp_id, clock_in, clock_out, total_hours, status FROM clockinout LIMIT 10;
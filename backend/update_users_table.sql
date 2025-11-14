-- Update users table structure
USE hrms_system;

-- Add employee_id column if it doesn't exist
SET @sql = IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = 'hrms_system' AND TABLE_NAME = 'users' AND COLUMN_NAME = 'employee_id') = 0,
    'ALTER TABLE users ADD COLUMN employee_id VARCHAR(50) UNIQUE AFTER email',
    'SELECT "employee_id column already exists"'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add profile_photo column if it doesn't exist
SET @sql = IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = 'hrms_system' AND TABLE_NAME = 'users' AND COLUMN_NAME = 'profile_photo') = 0,
    'ALTER TABLE users ADD COLUMN profile_photo LONGBLOB AFTER employee_id',
    'SELECT "profile_photo column already exists"'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Update existing records with employee IDs
UPDATE users SET employee_id = CONCAT('EMP', LPAD(id, 3, '0')) WHERE employee_id IS NULL OR employee_id = '';
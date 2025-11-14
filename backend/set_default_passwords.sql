USE hrms_system;

-- Update all users with default password
UPDATE users SET password = 'Eversoft@123' WHERE password != 'Eversoft@123';

-- Update demo users with their specific passwords
UPDATE users SET password = 'super123' WHERE email = 'superadmin@demo.com';
UPDATE users SET password = 'admin123' WHERE email = 'admin@demo.com';
UPDATE users SET password = 'emp123' WHERE email = 'employee@demo.com';
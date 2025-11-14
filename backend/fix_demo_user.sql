USE hrms_system;

-- Update user ID 3 to match frontend expectations
UPDATE users SET 
  name = 'Employee User',
  email = 'employee@demo.com'
WHERE id = 3;
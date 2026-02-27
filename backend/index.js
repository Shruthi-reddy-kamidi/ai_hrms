// backend/index.js
import express from "express";
import cors from "cors";
import multer from "multer";
import pool from './db.js';
import superAdminAPI from './super-admin-api.js';
import adminAPI from './admin-api.js';
import employeeAPI from './employee-api.js';

console.log('Routes loaded:', {
  superAdminAPI: typeof superAdminAPI,
  adminAPI: typeof adminAPI,
  employeeAPI: typeof employeeAPI
});

const app = express();
const PORT = 3001;

app.use(cors());
// Increase JSON and URL-encoded payload limits to 50MB for photo uploads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Test root route to verify server is responding
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Auth endpoints
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt for:', email);
    
    // Check employees table for login credentials, then get corresponding users table entry
    const [employees] = await pool.execute(
      'SELECT emp_id, emp_name, emp_email, emp_role FROM employees WHERE login_email = ? AND login_password = ?',
      [email, password]
    );
    
    if (employees.length > 0) {
      const employee = employees[0];
      
      // Find corresponding user in users table by emp_id
      const [users] = await pool.execute(
        'SELECT slno, name, email, emp_id, emp_role FROM users WHERE emp_id = ?',
        [employee.emp_id]
      );
      
      let user;
      if (users.length > 0) {
        // Use existing user from users table
        const userRecord = users[0];
        user = {
          id: userRecord.slno,
          emp_id: userRecord.emp_id,
          name: userRecord.name,
          email: userRecord.email,
          role: userRecord.emp_role.toLowerCase()
        };
      } else {
        // Create new user record in users table
        const [insertResult] = await pool.execute(
          'INSERT INTO users (name, email, emp_id, emp_role) VALUES (?, ?, ?, ?)',
          [employee.emp_name, employee.emp_email, employee.emp_id, employee.emp_role]
        );
        
        user = {
          id: insertResult.insertId,
          emp_id: employee.emp_id,
          name: employee.emp_name,
          email: employee.emp_email,
          role: employee.emp_role.toLowerCase()
        };
      }
      
      console.log('Login successful for user:', user);
      res.json({ success: true, user });
    } else {
      console.log('Invalid credentials for:', email);
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Login failed' });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  res.status(501).json({ message: 'Signup not implemented yet' });
});

// Register API routes
console.log('About to register routes...');
console.log('superAdminAPI type:', typeof superAdminAPI);
console.log('adminAPI type:', typeof adminAPI);
console.log('employeeAPI type:', typeof employeeAPI);

try {
  app.use('/api/super-admin', superAdminAPI);
  console.log('✓ Registered /api/super-admin');
} catch (err) {
  console.error('Error registering super-admin routes:', err);
}

try {
  app.use('/api/admin', adminAPI);
  console.log('✓ Registered /api/admin');
} catch (err) {
  console.error('Error registering admin routes:', err);
}

try {
  app.use('/api/employee', employeeAPI);
  console.log('✓ Registered /api/employee');
} catch (err) {
  console.error('Error registering employee routes:', err);
}

console.log('API routes registered:');
console.log('- /api/super-admin');
console.log('- /api/admin');
console.log('- /api/employee');

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Get User Profile endpoint
app.get("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Getting user profile:', id);

    const [users] = await pool.execute(
      'SELECT slno, name, email, emp_id, emp_role, photo FROM users WHERE slno = ?',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = users[0];
    
    // Convert photo buffer to base64 if it exists
    if (user.photo) {
      user.photo = user.photo.toString('base64');
    }

    res.json(user);
  } catch (error) {
    console.error('Error getting user:', error);
    res.status(500).json({ message: 'Failed to get user data' });
  }
});

// Profile endpoints
app.get("/api/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Get basic user info
    const [users] = await pool.execute(
      'SELECT name, email, emp_id, emp_role, photo FROM users WHERE slno = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = users[0];
    const [firstName, ...lastNameParts] = user.name.split(' ');
    const lastName = lastNameParts.join(' ');

    // Get additional profile info if exists
    const [profiles] = await pool.execute(
      'SELECT department, designation, phone, joining_date, address, emergency_contact, blood_group FROM employee_profiles WHERE user_id = ?',
      [userId]
    );

    const profile = {
      firstName,
      lastName,
      email: user.email,
      phone: profiles[0]?.phone || '',
      department: profiles[0]?.department || '',
      designation: profiles[0]?.designation || user.emp_role,
      joiningDate: profiles[0]?.joining_date || '',
      address: profiles[0]?.address || '',
      emergencyContact: profiles[0]?.emergency_contact || '',
      bloodGroup: profiles[0]?.blood_group || '',
      avatar: user.photo ? `data:image/jpeg;base64,${user.photo.toString('base64')}` : null
    };

    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Failed to load profile data' });
  }
});

app.put("/api/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const {
      firstName,
      lastName,
      phone,
      department,
      designation,
      address,
      emergencyContact,
      bloodGroup
    } = req.body;

    // Update user name
    await pool.execute(
      'UPDATE users SET name = ? WHERE slno = ?',
      [`${firstName} ${lastName}`, userId]
    );

    // Check if profile exists
    const [existing] = await pool.execute(
      'SELECT COUNT(*) as count FROM employee_profiles WHERE user_id = ?',
      [userId]
    );

    if (existing[0].count > 0) {
      // Update existing profile
      await pool.execute(
        `UPDATE employee_profiles SET 
         phone = ?, department = ?, designation = ?, 
         address = ?, emergency_contact = ?, blood_group = ? 
         WHERE user_id = ?`,
        [phone, department, designation, address, emergencyContact, bloodGroup, userId]
      );
    } else {
      // Create new profile
      await pool.execute(
        `INSERT INTO employee_profiles 
         (user_id, phone, department, designation, address, emergency_contact, blood_group)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, phone, department, designation, address, emergencyContact, bloodGroup]
      );
    }

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
});


// Update User Profile endpoint with photo upload

// Update User Profile endpoint with photo upload
app.put("/api/users/:id", upload.single('photo'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, emp_role, emp_id, current_password, new_password } = req.body;
    
    console.log('Updating user:', id, req.body);

    // Build update query dynamically
    const updateFields = [];
    const values = [];

    if (name) {
      updateFields.push('name = ?');
      values.push(name);
    }
    if (email) {
      updateFields.push('email = ?');
      values.push(email);
    }
    if (emp_role) {
      updateFields.push('emp_role = ?'); 
      values.push(emp_role);
    }
    if (emp_id) {
      updateFields.push('emp_id = ?');
      values.push(emp_id);
    }
    if (new_password) {
      updateFields.push('new_password = ?');
      values.push(new_password);
    }
    if (req.file) {
      updateFields.push('photo = ?');
      values.push(req.file.buffer);
    }

    // Add ID at the end of values array
    values.push(id);

    // Execute update only if there are fields to update
    if (updateFields.length > 0) {
      const query = `UPDATE users SET ${updateFields.join(', ')} WHERE slno = ?`;
      console.log('Update query:', query);

      const [result] = await pool.execute(query, values);

      if (result.affectedRows > 0) {
        // Fetch updated user data
        const [updatedUser] = await pool.execute(
          'SELECT slno as id, name, email, emp_id, emp_role, photo FROM users WHERE slno = ?',
          [id]
        );

        // Convert photo buffer to base64 if it exists
        if (updatedUser[0]?.photo) {
          updatedUser[0].photo = updatedUser[0].photo.toString('base64');
        }

        res.json({
          message: 'Profile updated successfully',
          user: updatedUser[0]
        });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } else {
      res.status(400).json({ message: 'No fields to update' });
    }
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Server is now listening and ready to accept requests');
  console.log('=== SERVER FULLY STARTED AND OPERATIONAL ===');
});

console.log('About to start listening...');

// Error handling
process.on('uncaughtException', (err) => {
  console.error('✗ Uncaught Exception:', err);
  // Don't exit - log and continue
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('✗ Unhandled Rejection at:', promise, 'reason:', reason);
  // Don't exit - log and continue
});

console.log('Error handlers registered');
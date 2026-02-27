// backend/index.js
import express from "express";
import cors from "cors";
import pool from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Create Employee
app.post("/api/employees", async (req, res) => {
  try {
    const {
      emp_id,
      emp_name,
      emp_email,
      emp_phone,
      emp_address,
      emp_dob,
      emp_blood_group,
      joining_date,
      login_email,
      login_password,
      status = 1
    } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO employees 
       (emp_id, emp_name, emp_email, emp_phone, emp_address, emp_dob, 
        emp_blood_group, joining_date, login_email, login_password, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [emp_id, emp_name, emp_email, emp_phone, emp_address, emp_dob, 
       emp_blood_group, joining_date, login_email, login_password, status]
    );

    res.status(201).json({ 
      message: "Employee created successfully", 
      employee: {
        emp_id,
        emp_name,
        emp_email,
        emp_phone,
        emp_address,
        emp_dob,
        emp_blood_group,
        joining_date,
        status
      }
    });
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get All Employees
app.get("/api/employees", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM employees");
    res.json(rows);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
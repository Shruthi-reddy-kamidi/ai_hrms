# Admin Dashboard Centralized Architecture

## Overview

A complete, independent Admin dashboard infrastructure has been implemented with centralized API, database connector, and CRUD service layers. This ensures clean separation from Super Admin and Employee dashboards.

## File Structure

### Backend Files

#### 1. **admin-db-connector.js** (Database Layer)
- **Location**: `backend/admin-db-connector.js`
- **Purpose**: Handles all database queries for Admin dashboard
- **Features**:
  - Employee Management (CRUD, search, filter by department)
  - Leave History Management (CRUD)
  - Attendance Management (CRUD)
  - Clock In/Out Management (CRUD)
- **Key Methods**:
  - `getEmployees()` - Get all employees excluding Super Admin
  - `searchEmployees(searchTerm)` - Search by name, email, or phone
  - `getLeaveHistory(employeeId?)` - Get leave records
  - `getAttendance(employeeId?)` - Get attendance records
  - `getClockInOut(employeeId?)` - Get clock in/out records

#### 2. **admin-api.js** (REST API Layer)
- **Location**: `backend/admin-api.js`
- **Purpose**: Express.js router with RESTful endpoints
- **Routes**:
  - `GET /employees` - Get all employees
  - `GET /employees/:id` - Get employee by ID
  - `POST /employees` - Create employee
  - `PUT /employees/:id` - Update employee
  - `DELETE /employees/:id` - Delete employee
  - `GET /employees/search/:query` - Search employees
  - `GET /employees/department/:dept` - Filter by department
  - Similar routes for leave-history, attendance, clockinout

#### 3. **index.js** (Server Configuration)
- **Location**: `backend/index.js`
- **Changes Made**:
  - Registered admin-api.js as `/api/admin` routes
  - Removed hardcoded admin routes
  - Now uses proper Express router pattern

```javascript
import adminAPI from './admin-api.js';
app.use('/api/admin', adminAPI);
```

### Frontend Files

#### 1. **adminCRUD.js** (Service Layer)
- **Location**: `frontend/src/services/adminCRUD.js`
- **Purpose**: Centralized service for all API calls
- **Base URL**: `http://localhost:3001/api/admin`
- **Classes/Methods**:
  - `getEmployees()` - Fetch all employees
  - `searchEmployees(query)` - Search employees
  - `createEmployee(data)` - Create new employee
  - `updateEmployee(id, data)` - Update employee
  - `deleteEmployee(id)` - Delete employee
  - Similar methods for leave, attendance, clock records

#### 2. **AdminEmployeeManagement.jsx** (Example Component)
- **Location**: `frontend/src/components/admin_db/AdminEmployeeManagement.jsx`
- **Features**:
  - Display all employees in a table
  - Search functionality
  - Create new employee form
  - Edit existing employee form
  - Delete employee with confirmation
  - Form validation
  - Loading states
- **Uses**: `adminCRUD` service for all API operations

#### 3. **AdminEmployeeManagement.css** (Styling)
- **Location**: `frontend/src/components/admin_db/AdminEmployeeManagement.css`
- **Features**:
  - Professional, responsive design
  - Mobile-friendly (768px breakpoint)
  - Form styling and validation
  - Table styling with hover effects
  - Button styles (primary, secondary, edit, delete)

## API Endpoints

### Base URL: `http://localhost:3001/api/admin`

#### Employee Management
```
GET    /employees              - Get all employees
GET    /employees/:id          - Get employee by ID
POST   /employees              - Create employee
PUT    /employees/:id          - Update employee
DELETE /employees/:id          - Delete employee
GET    /employees/search/:query - Search employees
GET    /employees/department/:dept - Get by department
```

#### Leave History
```
GET    /leave-history          - Get all leave records
GET    /leave-history/:id      - Get leave record by ID
POST   /leave-history          - Create leave record
PUT    /leave-history/:id      - Update leave record
DELETE /leave-history/:id      - Delete leave record
```

#### Attendance
```
GET    /attendance             - Get all attendance records
GET    /attendance/:id         - Get attendance by ID
POST   /attendance             - Create attendance record
PUT    /attendance/:id         - Update attendance record
DELETE /attendance/:id         - Delete attendance record
```

#### Clock In/Out
```
GET    /clockinout             - Get all clock records
GET    /clockinout/:id         - Get clock record by ID
POST   /clockinout             - Create clock record
PUT    /clockinout/:id         - Update clock record
DELETE /clockinout/:id         - Delete clock record
```

## Data Models

### Employee Response
```javascript
{
  id: number,
  name: string,
  email: string,
  phone: string,
  address: string,
  dob: date,
  bloodGroup: string,
  joiningDate: date,
  role: string,
  status: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Leave Record
```javascript
{
  id: number,
  employeeId: number,
  leaveType: string,
  startDate: date,
  endDate: date,
  reason: string,
  status: string,
  createdAt: timestamp
}
```

### Attendance Record
```javascript
{
  id: number,
  employeeId: number,
  date: date,
  checkInTime: time,
  checkOutTime: time,
  totalHours: number,
  status: string,
  createdAt: timestamp
}
```

### Clock Record
```javascript
{
  id: number,
  employeeId: number,
  clockIn: timestamp,
  clockOut: timestamp,
  status: string,
  createdAt: timestamp
}
```

## How to Use

### 1. In Components
```javascript
import adminCRUD from '../../services/adminCRUD';

// Get all employees
const employees = await adminCRUD.getEmployees();

// Search employees
const results = await adminCRUD.searchEmployees('john');

// Create employee
await adminCRUD.createEmployee({
  emp_name: 'John Doe',
  emp_email: 'john@example.com',
  emp_phone: '1234567890',
  emp_address: '123 Main St',
  emp_dob: '1990-01-01',
  emp_blood_group: 'O+',
  joining_date: '2024-01-01',
  emp_role: 'Employee',
  status: 1
});

// Update employee
await adminCRUD.updateEmployee(1, {
  emp_name: 'Jane Doe',
  status: 1
});

// Delete employee
await adminCRUD.deleteEmployee(1);
```

### 2. Import the Component
```javascript
import AdminEmployeeManagement from './components/admin_db/AdminEmployeeManagement';

// Use in your layout
<AdminEmployeeManagement />
```

## Security Features

✅ **Admin-Only Access**: Employees table excludes Super Admin role
✅ **Data Validation**: Input validation on all forms
✅ **Error Handling**: Try-catch blocks with user-friendly error messages
✅ **Field Mapping**: Camel case conversion for consistent API responses
✅ **Role Protection**: Prevent admins from creating/modifying Super Admin accounts

## Key Advantages

1. **Centralized Architecture**:
   - Single DB connector for all admin operations
   - Single API router for all endpoints
   - Single CRUD service for frontend

2. **Independent from Other Dashboards**:
   - No dependencies on Super Admin or Employee systems
   - Complete isolation of admin-specific logic
   - Can scale independently

3. **Reusable Components**:
   - Example AdminEmployeeManagement component
   - Can be adapted for other entities (leave, attendance, clock)
   - Professional UI with responsive design

4. **Easy Maintenance**:
   - Clear separation of concerns
   - Well-documented code
   - Easy to extend with new features

5. **Developer Experience**:
   - Consistent naming conventions
   - Clear API structure
   - Type safety through JSDoc comments

## Testing the Implementation

### 1. Start Backend
```bash
cd backend
npm start
```
Backend will run on `http://localhost:3001`

### 2. Start Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

### 3. Test Admin Endpoints
```bash
# Get all employees
curl http://localhost:3001/api/admin/employees

# Search employees
curl http://localhost:3001/api/admin/employees/search/john

# Create employee
curl -X POST http://localhost:3001/api/admin/employees \
  -H "Content-Type: application/json" \
  -d '{"emp_name":"John","emp_email":"john@test.com",...}'
```

### 4. Use in Components
Import the AdminEmployeeManagement component and it will automatically:
- Fetch employees on mount
- Display them in a table
- Allow search, create, edit, delete operations

## Future Enhancements

- Bulk employee import (CSV)
- Batch operations
- Advanced filtering and sorting
- Export to PDF/Excel
- Employee performance metrics
- Department analytics
- Salary management integration
- Leave balance tracking

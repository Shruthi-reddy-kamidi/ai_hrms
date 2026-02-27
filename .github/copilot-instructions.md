# AI Assistant Instructions for HRMS Project

## Project Overview

This is a Human Resource Management System (HRMS) with role-based access for Super Admin, Admin, and Employee users. The system follows a client-server architecture with React frontend and Node.js/MySQL backend.

## Architecture & Data Flow

### Frontend (`/frontend`)

- Single Page Application using React 19.1.1 and Vite
- Role-specific component organization in `/src/components/`:
  - `admin_db/` - Admin dashboard and management views
  - `employee_db/` - Employee self-service components
  - `super_admin_db/` - Super admin management interfaces
  - `login_signup/` - Authentication components

### Backend (`/backend`)

- Express.js REST API with MySQL database
- Key files:
  - `db.js` - Database connection and configuration
  - `index.js` - Main server setup and route definitions
  - SQL files (`*.sql`) - Database schema and seed data

## Development Workflow

### Starting Development Environment

Use `start-dev.bat` from project root, or manually:

```bash
# Terminal 1: Backend
cd backend && npm start

# Terminal 2: Frontend
cd frontend && npm run dev
```

### Common Operations

- Creating new employee: Extend `/frontend/src/components/{admin_db,super_admin_db}/CreateEmployee.jsx`
- Adding API endpoints: Update `/backend/index.js` and relevant SQL files
- UI changes: Components use paired `.jsx` and `.css` files in role-specific directories

## Project Conventions

### Component Organization

- Role-specific features are isolated in dedicated directories
- Reusable services live in `/frontend/src/services/`
- Each component has its own CSS file with matching name

### API Integration

- Frontend uses Axios for API calls through service modules
- API base URLs configured in `/frontend/src/services/api.js`
- Role-based API access controlled through backend middleware

### State Management

- Components use local React state and prop drilling
- API responses follow standard success/error format
- Authentication state managed through session storage

### Common Patterns

1. Employee data structure (see `frontend/src/components/admin_db/Employee.js`)
2. Dashboard layouts (reused across role-specific interfaces)
3. Form validation and error handling patterns

## Key Integration Points

1. Authentication flow (`/frontend/src/components/login_signup/Login.jsx`)
2. Database connections (`/backend/db.js`)
3. Role-based routing and access control
4. Attendance tracking system

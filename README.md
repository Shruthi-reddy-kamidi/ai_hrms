# HRMS (Human Resource Management System)

A complete HRMS solution with React frontend and Node.js backend, featuring role-based access control for Super Admin, Admin, and Employee roles.

## Features

- **Role-based Authentication**: Super Admin, Admin, Employee roles
- **Employee Management**: Create, read, update, delete employees
- **Dashboard**: Role-specific dashboards with analytics
- **Attendance Management**: Clock in/out functionality
- **Profile Management**: User profile updates
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

### Frontend
- React 19.1.1
- React Router DOM
- Axios for API calls
- Tailwind CSS
- Vite build tool

### Backend
- Node.js with Express
- MySQL database
- CORS enabled
- RESTful API design

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MySQL server running
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd 25-sep-25
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Database Setup**
   - Create a MySQL database named `hrms_system`
   - Update database credentials in `backend/db.js`
   - Tables will be created automatically on first run

5. **Start Development Servers**
   
   **Option 1: Use the batch script (Windows)**
   ```bash
   # From project root
   start-dev.bat
   ```
   
   **Option 2: Manual start**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

## Access URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## Demo Credentials

### Super Admin
- Email: `superadmin@demo.com`
- Password: `super123`

### Admin
- Email: `admin@demo.com`
- Password: `admin123`

### Employee
- Email: `employee@demo.com`
- Password: `emp123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `DELETE /api/employees` - Delete multiple employees

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

## Project Structure

```
25-sep-25/
├── backend/
│   ├── index.js          # Main server file
│   ├── db.js            # Database configuration
│   ├── package.json     # Backend dependencies
│   └── *.sql           # Database schema files
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   │   ├── admin_db/      # Admin components
│   │   │   ├── employee_db/   # Employee components
│   │   │   ├── super_admin_db/ # Super Admin components
│   │   │   └── login_signup/  # Auth components
│   │   ├── services/    # API service layer
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # App entry point
│   ├── package.json     # Frontend dependencies
│   └── vite.config.js   # Vite configuration
├── start-dev.bat        # Development startup script
└── README.md           # This file
```

## Development Notes

- The application uses localStorage for demo accounts and as fallback
- Database authentication is integrated with API fallback
- All tables are created automatically on first backend startup
- CORS is enabled for frontend-backend communication

## Troubleshooting

1. **Database Connection Issues**
   - Ensure MySQL is running
   - Check credentials in `backend/db.js`
   - Verify database `hrms_system` exists

2. **Port Conflicts**
   - Backend runs on port 3001
   - Frontend runs on port 5173
   - Change ports in respective config files if needed

3. **API Connection Issues**
   - Ensure backend is running before frontend
   - Check CORS settings in backend
   - Verify API base URL in `frontend/src/services/api.js`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
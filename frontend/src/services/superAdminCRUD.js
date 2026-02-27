import axios from 'axios';

/**
 * Super Admin CRUD Service
 * Handles all API calls for Super Admin dashboard
 */

const API_BASE_URL = 'http://localhost:3001/api/super-admin';

class SuperAdminCRUD {
  // ==================== EMPLOYEE MANAGEMENT ====================

  async getEmployees() {
    try {
      const response = await axios.get(`${API_BASE_URL}/employees`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  }

  async getEmployeeById(empId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/employees/${empId}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching employee:', error);
      throw error;
    }
  }

  async createEmployee(employeeData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/employees`, employeeData);
      return response.data;
    } catch (error) {
      console.error('Error creating employee:', error);
      throw error;
    }
  }

  async updateEmployee(empId, employeeData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/employees/${empId}`, employeeData);
      return response.data;
    } catch (error) {
      console.error('Error updating employee:', error);
      throw error;
    }
  }

  async deleteEmployee(empId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/employees/${empId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting employee:', error);
      throw error;
    }
  }

  async deleteMultipleEmployees(empIds) {
    try {
      const deletePromises = empIds.map(id => this.deleteEmployee(id));
      await Promise.all(deletePromises);
      return { success: true, message: 'Employees deleted successfully' };
    } catch (error) {
      console.error('Error deleting multiple employees:', error);
      throw error;
    }
  }

  // ==================== LEAVE MANAGEMENT ====================

  async getLeaveHistory(empId = null) {
    try {
      const url = empId
        ? `${API_BASE_URL}/leave-history?employeeId=${empId}`
        : `${API_BASE_URL}/leave-history`;
      const response = await axios.get(url);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching leave history:', error);
      throw error;
    }
  }

  async createLeave(leaveData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/leave-history`, leaveData);
      return response.data;
    } catch (error) {
      console.error('Error creating leave record:', error);
      throw error;
    }
  }

  async updateLeave(leaveId, leaveData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/leave-history/${leaveId}`, leaveData);
      return response.data;
    } catch (error) {
      console.error('Error updating leave record:', error);
      throw error;
    }
  }

  async deleteLeave(leaveId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/leave-history/${leaveId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting leave record:', error);
      throw error;
    }
  }

  // ==================== PAYROLL MANAGEMENT ====================

  async getPayroll(empId = null) {
    try {
      const url = empId
        ? `${API_BASE_URL}/payroll?employeeId=${empId}`
        : `${API_BASE_URL}/payroll`;
      const response = await axios.get(url);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching payroll:', error);
      throw error;
    }
  }

  async createPayroll(payrollData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/payroll`, payrollData);
      return response.data;
    } catch (error) {
      console.error('Error creating payroll record:', error);
      throw error;
    }
  }

  async updatePayroll(payrollId, payrollData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/payroll/${payrollId}`, payrollData);
      return response.data;
    } catch (error) {
      console.error('Error updating payroll record:', error);
      throw error;
    }
  }

  async deletePayroll(payrollId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/payroll/${payrollId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting payroll record:', error);
      throw error;
    }
  }

  // ==================== PROJECT MANAGEMENT ====================

  async getProjects() {
    try {
      const response = await axios.get(`${API_BASE_URL}/projects`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  }

  async getProjectById(projectId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/projects/${projectId}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching project:', error);
      throw error;
    }
  }

  async createProject(projectData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/projects`, projectData);
      return response.data;
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  }

  async updateProject(projectId, projectData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/projects/${projectId}`, projectData);
      return response.data;
    } catch (error) {
      console.error('Error updating project:', error);
      throw error;
    }
  }

  async deleteProject(projectId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/projects/${projectId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  }

  // ==================== TASK MANAGEMENT ====================

  async getTasks(projectId = null) {
    try {
      const url = projectId
        ? `${API_BASE_URL}/tasks?projectId=${projectId}`
        : `${API_BASE_URL}/tasks`;
      const response = await axios.get(url);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  async createTask(taskData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/tasks`, taskData);
      return response.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  async updateTask(taskId, taskData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/tasks/${taskId}`, taskData);
      return response.data;
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  async deleteTask(taskId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }

  // ==================== ATTENDANCE MANAGEMENT ====================

  async getAttendance(empId = null) {
    try {
      const url = empId
        ? `${API_BASE_URL}/attendance?employeeId=${empId}`
        : `${API_BASE_URL}/attendance`;
      const response = await axios.get(url);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching attendance:', error);
      throw error;
    }
  }

  async createAttendance(attendanceData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/attendance`, attendanceData);
      return response.data;
    } catch (error) {
      console.error('Error creating attendance record:', error);
      throw error;
    }
  }

  async updateAttendance(attendanceId, attendanceData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/attendance/${attendanceId}`, attendanceData);
      return response.data;
    } catch (error) {
      console.error('Error updating attendance record:', error);
      throw error;
    }
  }

  async deleteAttendance(attendanceId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/attendance/${attendanceId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting attendance record:', error);
      throw error;
    }
  }

  // ==================== CLOCK IN/OUT MANAGEMENT ====================

  async getClockInOut(empId = null) {
    try {
      const url = empId
        ? `${API_BASE_URL}/clockinout?employeeId=${empId}`
        : `${API_BASE_URL}/clockinout`;
      const response = await axios.get(url);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching clock in/out data:', error);
      throw error;
    }
  }

  async createClockInOut(clockData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/clockinout`, clockData);
      return response.data;
    } catch (error) {
      console.error('Error creating clock in/out record:', error);
      throw error;
    }
  }

  async updateClockInOut(clockId, clockData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/clockinout/${clockId}`, clockData);
      return response.data;
    } catch (error) {
      console.error('Error updating clock in/out record:', error);
      throw error;
    }
  }

  async deleteClockInOut(clockId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/clockinout/${clockId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting clock in/out record:', error);
      throw error;
    }
  }

  async getClockInOutByDate(date) {
    try {
      const response = await axios.get(`${API_BASE_URL}/clockinout/date/${date}`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching clock in/out data by date:', error);
      throw error;
    }
  }

  async getClockInOutByDateRange(startDate, endDate) {
    try {
      const response = await axios.get(`${API_BASE_URL}/clockinout/range`, {
        params: { startDate, endDate }
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching clock in/out data by date range:', error);
      throw error;
    }
  }

  async getAttendanceStatistics(date) {
    try {
      const response = await axios.get(`${API_BASE_URL}/attendance-statistics`, {
        params: { date }
      });
      return response.data.data || { totalEmployees: 0, presentCount: 0, absentCount: 0, averageHours: 0 };
    } catch (error) {
      console.error('Error fetching attendance statistics:', error);
      throw error;
    }
  }

  async getAttendanceStatisticsByDateRange(startDate, endDate) {
    try {
      const response = await axios.get(`${API_BASE_URL}/attendance-statistics/range`, {
        params: { startDate, endDate }
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching attendance statistics by date range:', error);
      throw error;
    }
  }

  async getTodayClockInOut() {
    try {
      const response = await axios.get(`${API_BASE_URL}/clockinout/today`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching today clock in/out data:', error);
      throw error;
    }
  }

  // ==================== SYSTEM SETTINGS ====================

  async getCompanyInfo() {
    try {
      const response = await axios.get(`${API_BASE_URL}/company-info`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching company info:', error);
      return null;
    }
  }

  async updateCompanyInfo(companyData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/company-info`, companyData);
      return response.data;
    } catch (error) {
      console.error('Error updating company info:', error);
      throw error;
    }
  }

  async getSecuritySettings() {
    try {
      const response = await axios.get(`${API_BASE_URL}/security-settings`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching security settings:', error);
      return null;
    }
  }

  async updateSecuritySettings(securityData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/security-settings`, securityData);
      return response.data;
    } catch (error) {
      console.error('Error updating security settings:', error);
      throw error;
    }
  }

  async getDepartments() {
    try {
      const response = await axios.get(`${API_BASE_URL}/departments`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching departments:', error);
      return [];
    }
  }

  async updateDepartments(departments) {
    try {
      const response = await axios.put(`${API_BASE_URL}/departments`, { departments });
      return response.data;
    } catch (error) {
      console.error('Error updating departments:', error);
      throw error;
    }
  }

  async getSystemConfig() {
    try {
      const response = await axios.get(`${API_BASE_URL}/system-config`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching system config:', error);
      return null;
    }
  }

  async updateSystemConfig(configData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/system-config`, configData);
      return response.data;
    } catch (error) {
      console.error('Error updating system config:', error);
      throw error;
    }
  }
}

export default new SuperAdminCRUD();
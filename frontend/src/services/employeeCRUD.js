import axios from 'axios';

/**
 * Employee CRUD Service
 * Handles all API calls for Employee dashboard
 */

const API_BASE_URL = 'http://localhost:3001/api/employee';

class EmployeeCRUD {
  // ==================== LEAVE MANAGEMENT ====================

  async getEmployeeLeaves(empId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/leaves/${empId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching employee leaves:', error);
      throw error;
    }
  }

  async submitLeaveRequest(leaveData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/leaves`, leaveData);
      return response.data;
    } catch (error) {
      console.error('Error submitting leave request:', error);
      throw error;
    }
  }
}

export default new EmployeeCRUD();
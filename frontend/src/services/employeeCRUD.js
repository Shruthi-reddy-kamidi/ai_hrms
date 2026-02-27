import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api/employee';

class EmployeeCRUD {
  // Get user profile
  async getUserProfile(userId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/profile/${userId}`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw error;
    }
  }

  // Update user profile
  async updateUserProfile(userId, userData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/profile/${userId}`, userData);
      return response.data;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  // Get leave history
  async getLeaveHistory(empId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/leaves/${empId}`);
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching leave history:', error);
      throw error;
    }
  }

  // Submit leave request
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
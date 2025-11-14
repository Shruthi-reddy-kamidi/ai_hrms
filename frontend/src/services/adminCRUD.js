import axios from 'axios';

/**
 * Admin CRUD Service
 * Handles all API calls for Admin dashboard
 */

const API_BASE_URL = 'http://localhost:3001/api/admin';

class AdminCRUD {
  // ==================== LEAVE MANAGEMENT ====================

  async getLeaveHistory(empId = null) {
    try {
      const url = empId
        ? `${API_BASE_URL}/leave?emp_id=${empId}`
        : `${API_BASE_URL}/leave`;
      const response = await axios.get(url);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching leave history:', error);
      throw error;
    }
  }

  async updateLeave(leaveId, leaveData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/leave/${leaveId}`, leaveData);
      return response.data;
    } catch (error) {
      console.error('Error updating leave record:', error);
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

  async getClockInOutByDate(date) {
    try {
      const response = await axios.get(`${API_BASE_URL}/clockinout/date/${date}`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching clock in/out data by date:', error);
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
}

export default new AdminCRUD();
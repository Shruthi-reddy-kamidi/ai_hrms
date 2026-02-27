import axios from 'axios';

// Use centralized admin API endpoint
const API_URL = 'http://localhost:3001/api/admin';

export const getAttendance = async (employeeId = null) => {
  try {
    const url = employeeId 
      ? `${API_URL}/attendance?employee_id=${employeeId}`
      : `${API_URL}/attendance`;
    const response = await axios.get(url);
    // Return data from response - handle both wrapped and direct responses
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const getAttendanceById = async (attendanceId) => {
  try {
    const response = await axios.get(`${API_URL}/attendance/${attendanceId}`);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const createAttendance = async (attendanceData) => {
  try {
    console.log('Creating attendance record:', attendanceData);
    const response = await axios.post(`${API_URL}/attendance`, attendanceData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const updateAttendance = async (attendanceId, attendanceData) => {
  try {
    console.log('Updating attendance record:', attendanceId, attendanceData);
    const response = await axios.put(`${API_URL}/attendance/${attendanceId}`, attendanceData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deleteAttendance = async (attendanceId) => {
  try {
    console.log('Deleting attendance record:', attendanceId);
    const response = await axios.delete(`${API_URL}/attendance/${attendanceId}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

// Get attendance by date range
export const getAttendanceByDateRange = async (startDate, endDate, employeeId = null) => {
  try {
    let url = `${API_URL}/attendance?start_date=${startDate}&end_date=${endDate}`;
    if (employeeId) {
      url += `&employee_id=${employeeId}`;
    }
    const response = await axios.get(url);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

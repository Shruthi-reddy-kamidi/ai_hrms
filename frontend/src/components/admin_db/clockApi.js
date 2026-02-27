import axios from 'axios';

// Use centralized admin API endpoint
const API_URL = 'http://localhost:3001/api/admin';

export const getAttendance = async (empId = null) => {
  try {
    const url = empId 
      ? `${API_URL}/attendance?emp_id=${empId}`
      : `${API_URL}/attendance`;
    const response = await axios.get(url);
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
    const response = await axios.post(`${API_URL}/attendance`, attendanceData);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const updateAttendance = async (attendanceId, attendanceData) => {
  try {
    const response = await axios.put(`${API_URL}/attendance/${attendanceId}`, attendanceData);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deleteAttendance = async (attendanceId) => {
  try {
    const response = await axios.delete(`${API_URL}/attendance/${attendanceId}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

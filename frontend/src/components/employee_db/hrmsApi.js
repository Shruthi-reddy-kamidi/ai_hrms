import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Employee APIs
export const createEmployee = async (employeeData) => {
  try {
    const response = await axios.post(`${API_URL}/employees`, employeeData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getEmployees = async () => {
  try {
    const response = await axios.get(`${API_URL}/employees`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Attendance APIs
export const clockIn = async (empId) => {
  try {
    const response = await axios.post(`${API_URL}/attendance/clock-in`, { empId });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const clockOut = async (empId) => {
  try {
    const response = await axios.post(`${API_URL}/attendance/clock-out`, { empId });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAttendanceHistory = async (empId) => {
  try {
    const response = await axios.get(`${API_URL}/attendance/${empId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
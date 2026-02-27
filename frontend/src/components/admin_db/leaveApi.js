import axios from 'axios';

// Use centralized admin API endpoint
const API_URL = 'http://localhost:3001/api/admin';

export const getLeaveHistory = async (empId = null) => {
  try {
    const url = empId 
      ? `${API_URL}/leave?emp_id=${empId}`
      : `${API_URL}/leave`;
    const response = await axios.get(url);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const getLeaveById = async (leaveId) => {
  try {
    const response = await axios.get(`${API_URL}/leave/${leaveId}`);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const createLeave = async (leaveData) => {
  try {
    console.log('Creating leave record:', leaveData);
    const response = await axios.post(`${API_URL}/leave`, leaveData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const updateLeave = async (leaveId, leaveData) => {
  try {
    console.log('Updating leave record:', leaveId, leaveData);
    const response = await axios.put(`${API_URL}/leave/${leaveId}`, leaveData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deleteLeave = async (leaveId) => {
  try {
    console.log('Deleting leave record:', leaveId);
    const response = await axios.delete(`${API_URL}/leave/${leaveId}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

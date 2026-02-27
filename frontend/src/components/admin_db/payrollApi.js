import axios from 'axios';

// Use centralized admin API endpoint
const API_URL = 'http://localhost:3001/api/admin';

export const getPayroll = async (empId = null) => {
  try {
    const url = empId 
      ? `${API_URL}/payroll?emp_id=${empId}`
      : `${API_URL}/payroll`;
    const response = await axios.get(url);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const getPayrollById = async (payrollId) => {
  try {
    const response = await axios.get(`${API_URL}/payroll/${payrollId}`);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const createPayroll = async (payrollData) => {
  try {
    console.log('Creating payroll record:', payrollData);
    const response = await axios.post(`${API_URL}/payroll`, payrollData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const updatePayroll = async (payrollId, payrollData) => {
  try {
    console.log('Updating payroll record:', payrollId, payrollData);
    const response = await axios.put(`${API_URL}/payroll/${payrollId}`, payrollData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deletePayroll = async (payrollId) => {
  try {
    console.log('Deleting payroll record:', payrollId);
    const response = await axios.delete(`${API_URL}/payroll/${payrollId}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

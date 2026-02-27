import axios from 'axios';

const API_URL = 'http://localhost:3001/api/super-admin';

export const createEmployee = async (employeeData) => {
  try {
    console.log('Creating employee:', employeeData);
    const response = await axios.post(`${API_URL}/employees`, employeeData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    if (error.response?.data?.error?.includes('Duplicate entry')) {
      throw new Error(`Employee ID ${employeeData.emp_id} already exists. A new ID will be generated.`);
    }
    throw error.response?.data?.error || 'Failed to create employee. Please try again.';
  }
};

export const getEmployees = async () => {
  try {
    const response = await axios.get(`${API_URL}/employees`);
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateEmployee = async (empId, employeeData) => {
  try {
    // Ensure we're using the emp_id from the employeeData
    const idToUse = employeeData.emp_id || empId;
    console.log('Updating employee:', idToUse, employeeData);
    const response = await axios.put(`${API_URL}/employees/${idToUse}`, employeeData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deleteEmployee = async (empId) => {
  try {
    console.log('Deleting employee:', empId);
    const response = await axios.delete(`${API_URL}/employees/${empId}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deleteEmployees = async (employeeIds) => {
  try {
    console.log('Deleting employees:', employeeIds);
    const deletePromises = employeeIds.map(empId => deleteEmployee(empId));
    await Promise.all(deletePromises);
    return { message: 'Employees deleted successfully' };
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};
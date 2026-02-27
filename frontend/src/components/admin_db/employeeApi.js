import axios from 'axios';

// Use centralized admin API endpoint
const API_URL = 'http://localhost:3001/api/admin';

export const createEmployee = async (employeeData) => {
  try {
    console.log('Creating employee:', employeeData);
    const response = await axios.post(`${API_URL}/employees`, employeeData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const getEmployees = async () => {
  try {
    const response = await axios.get(`${API_URL}/employees`);
    // Return data from response - handle both wrapped and direct responses
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateEmployee = async (empId, employeeData) => {
  try {
    // Ensure we're using the emp_id from the employeeData or empId parameter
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

// Delete multiple employees. If the backend supports a bulk delete endpoint,
// replace this implementation with a single request. For now we delete in parallel.
export const deleteEmployees = async (employeeIds = []) => {
  try {
    if (!Array.isArray(employeeIds) || employeeIds.length === 0) {
      return { success: false, message: 'No employee ids provided' };
    }
    const results = await Promise.all(
      employeeIds.map((id) => axios.delete(`${API_URL}/employees/${id}`))
    );
    return { success: true, results: results.map((r) => r.data) };
  } catch (error) {
    console.error('API Error (bulk delete):', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};
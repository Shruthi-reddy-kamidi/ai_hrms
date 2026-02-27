import axios from 'axios';

// Use centralized admin API endpoint
const API_URL = 'http://localhost:3001/api/admin';

export const getTasks = async (projectId = null) => {
  try {
    const url = projectId 
      ? `${API_URL}/tasks?project_id=${projectId}`
      : `${API_URL}/tasks`;
    const response = await axios.get(url);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const getTaskById = async (taskId) => {
  try {
    const response = await axios.get(`${API_URL}/tasks/${taskId}`);
    return response.data.data || response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const createTask = async (taskData) => {
  try {
    console.log('Creating task:', taskData);
    const response = await axios.post(`${API_URL}/tasks`, taskData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const updateTask = async (taskId, taskData) => {
  try {
    console.log('Updating task:', taskId, taskData);
    const response = await axios.put(`${API_URL}/tasks/${taskId}`, taskData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

export const deleteTask = async (taskId) => {
  try {
    console.log('Deleting task:', taskId);
    const response = await axios.delete(`${API_URL}/tasks/${taskId}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error);
    throw error.response?.data || error.message;
  }
};

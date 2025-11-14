import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  signup: async (name, email, password, role = 'employee') => {
    const response = await api.post('/auth/signup', { name, email, password, role });
    return response.data;
  }
};

// User API
export const userAPI = {
  getProfile: async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  updateProfile: async (userId, formData) => {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };
    const response = await api.put(`/users/${userId}`, formData, config);
    return response.data;
  },
};

// Employee API
export const employeeAPI = {
  getAll: async () => {
    const response = await api.get('/employees');
    return response.data;
  },
  
  create: async (employeeData) => {
    const response = await api.post('/employees', employeeData);
    return response.data;
  },
  
  update: async (empId, employeeData) => {
    const response = await api.put(`/employees/${empId}`, employeeData);
    return response.data;
  },
  
  delete: async (empId) => {
    const response = await api.delete(`/employees/${empId}`);
    return response.data;
  },
  
  deleteMultiple: async (employeeIds) => {
    const response = await api.delete('/employees', { data: { employeeIds } });
    return response.data;
  }
};

export default api;
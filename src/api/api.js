import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add Interceptor for JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Food APIs
export const fetchFoodItems = async () => {
  const response = await api.get('/food');
  return response.data;
};

// Table APIs
export const fetchTables = async () => {
  const response = await api.get('/tables');
  return response.data;
};

// Reservation APIs
export const createReservation = async (reservationData) => {
  const response = await api.post('/reserve', reservationData);
  return response.data;
};

// Auth APIs
export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const fetchUserProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};

export default api;

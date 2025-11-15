import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Update this to your Django backend URL
const API_BASE_URL = 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  login: (username, password) => api.post('/auth/login/', { username, password }),
  getProfile: () => api.get('/auth/profile/'),
};

// Student endpoints
export const studentAPI = {
  createActivity: (data) => api.post('/students/activity/', data),
  getTodayActivities: () => api.get('/students/activity/today/'),
  startSession: () => api.post('/students/start-session/'),
  endSession: () => api.post('/students/end-session/'),
  getExerciseSuggestions: () => api.get('/students/exercise-suggestions/'),
};

// Teacher endpoints
export const teacherAPI = {
  getStudents: () => api.get('/teachers/students/'),
  getStudentActivities: (studentId) => api.get(`/teachers/students/${studentId}/activities/`),
  getAcademicAlerts: () => api.get('/teachers/academic-alerts/'),
  updateScore: (data) => api.post('/teachers/update-score/', data),
  getStudentAcademicTrends: (studentId) => api.get(`/teachers/students/${studentId}/academic-trends/`),
};

// Parent endpoints
export const parentAPI = {
  getStatus: () => api.get('/parents/status/'),
  getRemarks: () => api.get('/parents/remarks/'),
  getPerformanceSummary: () => api.get('/parents/performance-summary/'),
  getAcademicAlerts: () => api.get('/parents/academic-alerts/'),
};



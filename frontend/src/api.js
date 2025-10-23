import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

console.log('API_URL configured as:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log('Making API request to:', config.baseURL + config.url);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API response received:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API response error:', error.message);
    if (error.response) {
      console.error('Error response:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('No response received:', error.request);
    }
    return Promise.reject(error);
  }
);

export const getDonors = () => api.get('/donors');
export const createDonor = (data) => api.post('/donor', data);
export const getPatients = () => api.get('/patients');
export const createPatient = (data) => api.post('/patient', data);
export const getBlood = () => api.get('/blood');
export const createBlood = (data) => api.post('/blood', data);
export const getOrgans = () => api.get('/organs');
export const createOrgan = (data) => api.post('/organ', data);
export const createDonation = (data) => api.post('/donation', data);
export const getDonations = () => api.get('/donations');
export const getMatchingDonors = (patientId) => api.get(`/matching-donors/${patientId}`);
export const getTeams = () => api.get('/teams');
export const getBloodBanks = () => api.get('/bloodbanks');
export const getOrganBanks = () => api.get('/organbanks');

export default api;

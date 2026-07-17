import axios from 'axios';
import Constants from 'expo-constants';

const SINGLE_USER_TOKEN = Constants.expoConfig?.extra?.apiToken ?? '';
const BASE_URL = Constants.expoConfig?.extra?.apiUrl ?? '';

const client = axios.create({ baseURL: BASE_URL });

client.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${SINGLE_USER_TOKEN}`;
  return config;
});

export const api = {
  getExercises: () => client.get('/exercises'),
  startSession: (data) => client.post('/sessions/start', data),
  addRep: (data) => client.post('/sessions/rep', data),
  finishSession: (id) => client.put(`/sessions/${id}/finish`),
  getSessions: () => client.get('/sessions'),
  getSession: (id) => client.get(`/sessions/${id}`),
  exportSession: (id, format) => client.get(`/sessions/${id}/export?format=${format}`),
};

export default client;
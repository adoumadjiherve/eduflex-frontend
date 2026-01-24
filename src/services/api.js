import axios from 'axios';

// On définit l'URL de base directement ou via une variable d'environnement
const API_URL = 'https://eduflex-backend-5zrw.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// --- Fonctions d'exportation ---

export const login = async (data) => {
  // On utilise l'instance 'api' créée plus haut
  const res = await api.post('/login', data);
  return res.data;
};

export const register = async (data) => {
  const res = await api.post('/register', data);
  return res.data;
};

export const getCourses = async (token) => {
  const res = await api.get('/courses', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export default api;
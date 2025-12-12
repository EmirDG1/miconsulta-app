import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// interceptor para agregar token a todas las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// pacientes
export const pacientesAPI = {
  getAll: () => api.get('/pacientes'),
  search: (query) => api.get(`/pacientes/search?query=${query}`),
  getById: (id) => api.get(`/pacientes/${id}`),
  create: (data) => api.post('/pacientes', data),
  update: (id, data) => api.put(`/pacientes/${id}`, data),
  delete: (id) => api.delete(`/pacientes/${id}`)
};

// consultas
export const consultasAPI = {
  getByPacienteId: (pacienteId) => api.get(`/consultas/paciente/${pacienteId}`),
  getById: (id) => api.get(`/consultas/${id}`),
  create: (data) => api.post('/consultas', data),
  update: (id, data) => api.put(`/consultas/${id}`, data)
};

// recetas
export const recetasAPI = {
  getByPacienteId: (pacienteId) => api.get(`/recetas/paciente/${pacienteId}`),
  getByConsultaId: (consultaId) => api.get(`/recetas/consulta/${consultaId}`),
  getById: (id) => api.get(`/recetas/${id}`),
  create: (data) => api.post('/recetas', data),
  delete: (id) => api.delete(`/recetas/${id}`)
};

// configuracion
export const configuracionAPI = {
  get: () => api.get('/configuracion'),
  save: (data) => api.post('/configuracion', data)
};

export default api;

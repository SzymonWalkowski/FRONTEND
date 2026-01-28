import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    }
});

// Automatyczne dołączanie tokena do każdego zapytania
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('walsify_access');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
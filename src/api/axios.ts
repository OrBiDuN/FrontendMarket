import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: 'http://localhost:8081/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Интерцептор для добавления API ключа
api.interceptors.request.use(
    (config) => {
        const apiKey = localStorage.getItem('apiKey');
        console.log('Sending request to:', config.url, 'with API Key:', apiKey); // Для отладки
        if (apiKey) {
            config.headers['X-API-Key'] = apiKey;
        } else {
            console.warn('No API key found in localStorage');
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Интерцептор для обработки ошибок
api.interceptors.response.use(
    (response) => {
        console.log('Response:', response.status, response.data);
        return response;
    },
    (error) => {
        console.error('API Error:', error.response?.status, error.response?.data);
        if (error.response?.status === 401) {
            toast.error('Unauthorized. Please check your API key.');
            localStorage.removeItem('apiKey');
            window.location.href = '/login';
        } else if (error.response?.status === 403) {
            toast.error('Access denied (403). Check your API key permissions.');
        } else if (error.response?.data?.message) {
            toast.error(error.response.data.message);
        } else {
            toast.error('Network error. Please check your connection.');
        }
        return Promise.reject(error);
    }
);

export default api;
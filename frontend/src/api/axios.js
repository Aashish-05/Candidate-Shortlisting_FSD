import axios from 'axios';

const api = axios.create({
    // In local development, it will use localhost. 
    // In production, it will use the URL you provide in Vercel/Render.
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export default api;

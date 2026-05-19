import api from './axios';
import type { DashboardStats } from '../types';

export const dashboardApi = {
    getStats: async () => {
        const response = await api.get<DashboardStats>('/dashboard/stats');
        return response.data;
    },

    getInventoryStats: async () => {
        const response = await api.get('/dashboard/inventory');
        return response.data;
    },
};
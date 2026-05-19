import api from './axios';
import type { Loan, LoanOperation } from '../types';

export const loansApi = {
    getAll: async () => {
        const response = await api.get<Loan[]>('/loans');
        return response.data;
    },

    getAllActive: async () => {
        const response = await api.get<Loan[]>('/loans');
        return response.data;
    },

    // Измените параметр с clientName на clientNickname
    create: async (clientNickname: string, amount: number, dailyPercent: number) => {
        const response = await api.post<Loan>(`/loans?clientNickname=${clientNickname}&amount=${amount}&dailyPercent=${dailyPercent}`);
        return response.data;
    },

    makePayment: async (id: number, amount: number) => {
        const response = await api.post<Loan>(`/loans/${id}/payment?amount=${amount}`);
        return response.data;
    },

    changeRate: async (id: number, newRate: number) => {
        const response = await api.post<Loan>(`/loans/${id}/rate?newRate=${newRate}`);
        return response.data;
    },

    closeLoan: async (id: number) => {
        const response = await api.post<Loan>(`/loans/${id}/close`);
        return response.data;
    },

    getHistory: async (id: number) => {
        const response = await api.get<LoanOperation[]>(`/loans/${id}/history`);
        return response.data;
    },

    getStats: async () => {
        const response = await api.get('/loans/stats');
        return response.data;
    },
    increaseLoanAmount: async (id: number, amount: number) => {
        const response = await api.post<Loan>(`/loans/${id}/increase?amount=${amount}`);
        return response.data;
    },

};
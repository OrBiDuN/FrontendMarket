import api from './axios';
import type { Product } from '../types';

export const productsApi = {
    getAll: async () => {
        const response = await api.get<Product[]>('/products');
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get<Product>(`/products/${id}`);
        return response.data;
    },

    create: async (product: FormData) => {
        const response = await api.post<Product>('/products', product, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    update: async (id: number, product: FormData) => {
        const response = await api.put<Product>(`/products/${id}`, product, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    updateQuantity: async (id: number, quantity: number) => {
        const response = await api.patch<Product>(`/products/${id}/quantity?quantity=${quantity}`);
        return response.data;
    },

    delete: async (id: number) => {
        await api.delete(`/products/${id}`);
    },
};
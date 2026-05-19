import { create } from 'zustand';
import type { Product } from '../types';
import { productsApi } from '../api/products';
import toast from 'react-hot-toast';

interface ProductStore {
    products: Product[];
    loading: boolean;
    fetchProducts: () => Promise<void>;
    addProduct: (formData: FormData) => Promise<void>;
    updateProduct: (id: number, formData: FormData) => Promise<void>;
    updateQuantity: (id: number, quantity: number) => Promise<void>;
    deleteProduct: (id: number) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set, get) => ({
    products: [],
    loading: false,

    fetchProducts: async () => {
        set({ loading: true });
        try {
            const products = await productsApi.getAll();
            set({ products });
        } catch (error) {
            toast.error('Failed to load products');
        } finally {
            set({ loading: false });
        }
    },

    addProduct: async (formData) => {
        try {
            const newProduct = await productsApi.create(formData);
            set({ products: [...get().products, newProduct] });
            toast.success('Product created successfully');
        } catch (error) {
            toast.error('Failed to create product');
        }
    },

    updateProduct: async (id, formData) => {
        try {
            const updated = await productsApi.update(id, formData);
            set({
                products: get().products.map(p => p.id === id ? updated : p)
            });
            toast.success('Product updated successfully');
        } catch (error) {
            toast.error('Failed to update product');
        }
    },

    updateQuantity: async (id, quantity) => {
        try {
            const updated = await productsApi.updateQuantity(id, quantity);
            set({
                products: get().products.map(p => p.id === id ? updated : p)
            });
            toast.success('Quantity updated successfully');
        } catch (error) {
            toast.error('Failed to update quantity');
        }
    },

    deleteProduct: async (id) => {
        try {
            await productsApi.delete(id);
            set({ products: get().products.filter(p => p.id !== id) });
            toast.success('Product deleted successfully');
        } catch (error) {
            toast.error('Failed to delete product');
        }
    },
}));
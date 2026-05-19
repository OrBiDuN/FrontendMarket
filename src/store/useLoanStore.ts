import { create } from 'zustand';
import type { Loan, LoanOperation } from '../types';
import { loansApi } from '../api/loans';
import toast from 'react-hot-toast';

interface LoanStore {
    loans: Loan[];
    loading: boolean;
    loanHistory: LoanOperation[];
    loadingHistory: boolean;
    fetchLoans: () => Promise<void>;
    createLoan: (clientNickname: string, amount: number, dailyPercent: number) => Promise<void>;
    makePayment: (id: number, amount: number) => Promise<void>;
    closeLoan: (id: number) => Promise<void>;
    fetchLoanHistory: (id: number) => Promise<void>;
    increaseLoanAmount: (id: number, amount: number) => Promise<void>;
}

export const useLoanStore = create<LoanStore>((set, get) => ({
    loans: [],
    loading: false,
    loanHistory: [],
    loadingHistory: false,

    fetchLoans: async () => {
        set({ loading: true });
        try {
            const loans = await loansApi.getAllActive();
            set({ loans });
        } catch (error) {
            toast.error('Failed to load loans');
        } finally {
            set({ loading: false });
        }
    },

    createLoan: async (clientNickname, amount, dailyPercent) => {
        try {
            console.log('Creating loan with:', { clientNickname, amount, dailyPercent });
            const newLoan = await loansApi.create(clientNickname, amount, dailyPercent);
            console.log('Loan created:', newLoan);
            set({ loans: [...get().loans, newLoan] });
            toast.success('Loan created successfully');
        } catch (error) {
            console.error('Failed to create loan:', error);
            toast.error('Failed to create loan');
        }
    },

    makePayment: async (id, amount) => {
        try {
            const updated = await loansApi.makePayment(id, amount);
            set({
                loans: get().loans.map(l => l.id === id ? updated : l)
            });
            toast.success('Payment recorded successfully');
        } catch (error) {
            toast.error('Failed to process payment');
        }
    },

    closeLoan: async (id) => {
        try {
            const updated = await loansApi.closeLoan(id);
            set({
                loans: get().loans.map(l => l.id === id ? updated : l)
            });
            toast.success('Loan closed successfully');
        } catch (error) {
            toast.error('Failed to close loan');
        }
    },

    fetchLoanHistory: async (id: number) => {
        set({ loadingHistory: true });
        try {
            const history = await loansApi.getHistory(id);
            set({ loanHistory: history });
        } catch (error) {
            console.error('Failed to load loan history:', error);
            toast.error('Failed to load loan history');
        } finally {
            set({ loadingHistory: false });
        }
    },
    increaseLoanAmount: async (id: number, amount: number) => {
        try {
            const updated = await loansApi.increaseLoanAmount(id, amount);
            set({
                loans: get().loans.map(l => l.id === id ? updated : l)
            });
            toast.success('Loan amount increased successfully');
        } catch (error) {
            toast.error('Failed to increase loan amount');
        }
    },
}));
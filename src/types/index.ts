export interface Product {
    id: number;
    name: string;
    category: string;
    quantity: number;
    buyPrice: number;
    sellPrice: number;
    description?: string;
    imageUrl?: string;
    imagePath?: string;
    createdAt: string;
    updatedAt?: string;
    profit?: number;
    totalValue?: number;
}

export interface Loan {
    id: number;
    clientName: string;
    clientDiscord?: string;
    startSum: number;
    currentSum: number;
    dailyPercent: number;
    createdAt: string;
    closedAt?: string;
    status: 'ACTIVE' | 'CLOSED';
    operations?: LoanOperation[];
}



export interface LoanOperation {
    id: number;
    loanId: number;
    type: 'CREATE' | 'PERCENT_ADD' | 'PAYMENT' | 'RATE_CHANGE' | 'CLOSE';
    amount: number;
    newBalance: number;
    description: string;
    createdAt: string;
}

// Убедитесь, что этот интерфейс определен и экспортируется
export interface DashboardStats {
    totalInventoryValue: number;
    totalProducts: number;
    totalDebt: number;
    activeLoans: number;
    totalLoans: number;
    timestamp: string;
}

export interface ApiKey {
    id: number;
    key: string;
    name: string;
    role: string;
    expiresAt: string;
    active: boolean;
    createdAt: string;
}
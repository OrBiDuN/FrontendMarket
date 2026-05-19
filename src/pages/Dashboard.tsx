import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
    DollarSign,
    Package,
    CreditCard,
    TrendingUp,
    TrendingDown,
    Activity,
    ShoppingCart,
    Truck
} from 'lucide-react';
import { dashboardApi } from '../api/dashboard';
import { loansApi } from '../api/loans';
import toast from 'react-hot-toast';
import { formatNumber } from '../utils/formatNumber';

interface Stats {
    totalInventoryValue: number;
    totalProducts: number;
    totalDebt: number;
    activeLoans: number;
    totalLoans: number;
}

const Dashboard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [dashboardStats, loanStats] = await Promise.all([
                dashboardApi.getStats(),
                loansApi.getStats()
            ]);

            setStats({
                totalInventoryValue: dashboardStats.totalInventoryValue,
                totalProducts: dashboardStats.totalProducts,
                totalDebt: loanStats.totalDebt,
                activeLoans: loanStats.activeLoans,
                totalLoans: dashboardStats.totalLoans
            });
        } catch (error) {
            toast.error(t('common.error') || 'Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = () => {
        navigate('/products?action=add');
    };

    const handleNewLoan = () => {
        navigate('/loans?action=add');
    };

    const handlePurchase = () => {
        navigate('/purchase');
    };

    const handleSale = () => {
        navigate('/sale');
    };

    const cards = [
        {
            title: t('dashboard.inventoryValue'),
            value: stats?.totalInventoryValue || 0,
            icon: Package,
            color: 'from-blue-500 to-blue-600',
            prefix: '$'
        },
        {
            title: t('dashboard.totalProducts'),
            value: stats?.totalProducts || 0,
            icon: Package,
            color: 'from-green-500 to-green-600',
        },
        {
            title: t('dashboard.activeLoans'),
            value: stats?.activeLoans || 0,
            icon: CreditCard,
            color: 'from-purple-500 to-purple-600',
        },
        {
            title: t('dashboard.totalDebt'),
            value: stats?.totalDebt || 0,
            icon: TrendingUp,
            color: 'from-red-500 to-red-600',
            prefix: '$'
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-white">{t('common.loading')}</div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">{t('dashboard.title')}</h1>
                <p className="text-gray-400">{t('dashboard.subtitle')}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={index}
                            className="relative overflow-hidden bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl"></div>
                            <div className="relative z-10">
                                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${card.color} mb-4`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <p className="text-gray-400 text-sm mb-1">{card.title}</p>
                                <p className="text-2xl font-bold text-white">
                                    {card.prefix}
                                    {formatNumber(card.value)}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Quick Actions - 4 кнопки */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Товары</h3>
                        <Package className="w-5 h-5 text-primary-400" />
                    </div>
                    <div className="space-y-2">
                        <button
                            onClick={handleAddProduct}
                            className="w-full px-4 py-2 bg-primary-600/20 text-primary-400 rounded-lg hover:bg-primary-600/30 transition-colors text-sm"
                        >
                            Добавить товар
                        </button>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Кредиты</h3>
                        <CreditCard className="w-5 h-5 text-primary-400" />
                    </div>
                    <div className="space-y-2">
                        <button
                            onClick={handleNewLoan}
                            className="w-full px-4 py-2 bg-primary-600/20 text-primary-400 rounded-lg hover:bg-primary-600/30 transition-colors text-sm"
                        >
                            Новый кредит
                        </button>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Закупка</h3>
                        <Truck className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="space-y-2">
                        <button
                            onClick={handlePurchase}
                            className="w-full px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors text-sm"
                        >
                            Оформить закупку
                        </button>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Продажа</h3>
                        <ShoppingCart className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div className="space-y-2">
                        <button
                            onClick={handleSale}
                            className="w-full px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 transition-colors text-sm"
                        >
                            Оформить продажу
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
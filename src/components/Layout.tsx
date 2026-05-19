import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    LayoutDashboard,
    Package,
    CreditCard,
    LogOut,
    Menu,
    X,
    Bell,
    User,
    Settings
} from 'lucide-react';

interface LayoutProps {
    children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const menuItems = [
        { path: '/', label: t('common.dashboard'), icon: LayoutDashboard },
        { path: '/products', label: t('common.products'), icon: Package },
        { path: '/loans', label: t('common.loans'), icon: CreditCard },
    ];

    const handleLogout = () => {
        localStorage.removeItem('apiKey');
        localStorage.removeItem('userRole');
        navigate('/login');
    };

    const goToSettings = () => {
        navigate('/settings');
    };

    const goToProfile = () => {
        // navigate('/profile');
    };

    const isSettingsActive = location.pathname === '/settings';
    const isProfileActive = location.pathname === '/profile';

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900/95 backdrop-blur-lg border-r border-white/10 transform transition-transform duration-200 ease-in-out ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
            }`}>
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-white/10">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                            NextReyShop
                        </h1>
                        <p className="text-xs text-gray-400 mt-1">Trade & Inventory Platform</p>
                    </div>

                    <nav className="flex-1 p-4 space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                                        isActive
                                            ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                                            : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-white/10 space-y-2">
                        <button
                            onClick={goToProfile}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 w-full ${
                                isProfileActive
                                    ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <User className="w-5 h-5" />
                            <span>{t('common.profile')}</span>
                        </button>

                        <button
                            onClick={goToSettings}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 w-full ${
                                isSettingsActive
                                    ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <Settings className="w-5 h-5" />
                            <span>{t('common.settings')}</span>
                        </button>

                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full transition-all duration-200"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>{t('common.logout')}</span>
                        </button>
                    </div>
                </div>
            </div>

            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 rounded-lg border border-white/10"
            >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="lg:ml-64">
                <header className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-lg border-b border-white/10">
                    <div className="flex items-center justify-between px-6 py-4">
                        <div className="flex items-center space-x-4">
                            <h2 className="text-xl font-semibold text-white">
                                {menuItems.find(item => item.path === location.pathname)?.label ||
                                    (location.pathname === '/settings' ? t('common.settings') :
                                        location.pathname === '/profile' ? t('common.profile') :
                                            t('common.dashboard'))}
                            </h2>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors relative">
                                <Bell className="w-5 h-5 text-gray-300" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm font-semibold">A</span>
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-sm font-medium text-white">Admin</p>
                                    <p className="text-xs text-gray-400">Administrator</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
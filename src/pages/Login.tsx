import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Key, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { authApi } from '../api/auth';

const Login = () => {
    const { t } = useTranslation();
    const [apiKey, setApiKey] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!apiKey.trim()) {
            toast.error('Please enter your API key');
            return;
        }

        setLoading(true);
        try {
            const response = await authApi.verifyKey(apiKey);
            if (response.valid) {
                localStorage.setItem('apiKey', apiKey);
                localStorage.setItem('userRole', response.role || 'USER');
                toast.success('Login successful! Redirecting...');
                setTimeout(() => {
                    navigate('/', { replace: true });
                }, 500);
            } else {
                toast.error('Invalid API key');
            }
        } catch (error) {
            toast.error('Failed to authenticate');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 mb-4">
                        <Key className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">NextReyShop</h1>
                    <p className="text-gray-400">{t('auth.enterApiKey')}</p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                {t('auth.apiKey')}
                            </label>
                            <input
                                type="text"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                placeholder="Enter your API key"
                                className="w-full px-4 py-3 bg-gray-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                                disabled={loading}
                                autoFocus
                            />
                            <p className="mt-2 text-xs text-gray-500">
                                {t('auth.defaultKey')}
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <LogIn className="w-5 h-5" />
                                    <span>{t('auth.loginButton')}</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-white/10">
                        <p className="text-center text-sm text-gray-500">
                            {t('auth.noKey')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Loans from './pages/Loans';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Layout from './components/Layout';
import Purchase from './pages/Purchase';
import Sale from './pages/Sale';
import { authApi } from './api/auth';
import './i18n'; // Импортируем i18n

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const apiKey = localStorage.getItem('apiKey');
        if (apiKey) {
            authApi.verifyKey(apiKey)
                .then((response) => {
                    if (response.valid) {
                        setIsAuthenticated(true);
                    } else {
                        localStorage.removeItem('apiKey');
                        setIsAuthenticated(false);
                    }
                })
                .catch(() => {
                    localStorage.removeItem('apiKey');
                    setIsAuthenticated(false);
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <Router>
            <Toaster position="top-right" />
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/"
                    element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}
                >
                    <Route index element={<Dashboard />} />
                    <Route path="products" element={<Products />} />
                    <Route path="loans" element={<Loans />} />
                    <Route path="purchase" element={<Purchase />} />
                    <Route path="sale" element={<Sale />} />
                    <Route path="settings" element={<Settings />} />
                </Route>

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;
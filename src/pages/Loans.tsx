import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, DollarSign, Percent, X, Clock, CheckCircle, History, TrendingUp } from 'lucide-react';
import { useLoanStore } from '../store/useLoanStore';
import LoanHistoryModal from '../components/LoanHistoryModal';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { formatNumber, parseFormattedNumber, handleNumberInput } from '../utils/formatNumber';

const Loans = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const { loans, loading, fetchLoans, createLoan, makePayment, closeLoan, increaseLoanAmount } = useLoanStore();
    const [showModal, setShowModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showIncreaseModal, setShowIncreaseModal] = useState(false);
    const [selectedLoan, setSelectedLoan] = useState<any>(null);
    const [selectedLoanForHistory, setSelectedLoanForHistory] = useState<{id: number, name: string} | null>(null);
    const [paymentAmount, setPaymentAmount] = useState(0);
    const [paymentAmountDisplay, setPaymentAmountDisplay] = useState('');
    const [increaseAmount, setIncreaseAmount] = useState(0);
    const [increaseAmountDisplay, setIncreaseAmountDisplay] = useState('');
    const [formData, setFormData] = useState({
        clientNickname: '',
        amount: 0,
        amountDisplay: '',
        dailyPercent: 5
    });

    useEffect(() => {
        fetchLoans();

        // Проверяем параметр URL для автоматического открытия модалки
        const action = searchParams.get('action');
        if (action === 'add') {
            setShowModal(true);
            // Убираем параметр из URL без перезагрузки
            window.history.replaceState({}, '', '/loans');
        }
    }, []);

    // ... остальной код без изменений

    useEffect(() => {
        fetchLoans();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.clientNickname || formData.amount <= 0) {
            toast.error(t('loans.fillRequired') );
            return;
        }
        await createLoan(formData.clientNickname, formData.amount, formData.dailyPercent);
        setShowModal(false);
        setFormData({
            clientNickname: '',
            amount: 0,
            amountDisplay: '',
            dailyPercent: 5
        });
    };

    const handlePayment = async () => {
        if (!selectedLoan) return;
        if (paymentAmount <= 0) {
            toast.error(t('loans.validAmount'));
            return;
        }
        await makePayment(selectedLoan.id, paymentAmount);
        setShowPaymentModal(false);
        setPaymentAmount(0);
        setPaymentAmountDisplay('');
        setSelectedLoan(null);
    };

    const handleIncrease = async () => {
        if (!selectedLoan) return;
        if (increaseAmount <= 0) {
            toast.error('Please enter a valid amount');
            return;
        }
        await increaseLoanAmount(selectedLoan.id, increaseAmount);
        setShowIncreaseModal(false);
        setIncreaseAmount(0);
        setIncreaseAmountDisplay('');
        setSelectedLoan(null);
    };

    const handleCloseLoan = async (loan: any) => {
        if (confirm(t('loans.confirmClose', { name: loan.clientName }) || `Are you sure you want to close loan for ${loan.clientName}?`)) {
            await closeLoan(loan.id);
        }
    };

    const getStatusColor = (status: string) => {
        return status === 'ACTIVE' ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-gray-400/10';
    };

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
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{t('loans.title')}</h1>
                    <p className="text-gray-400">{t('loans.subtitle')}</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-200 flex items-center space-x-2"
                >
                    <Plus className="w-5 h-5" />
                    <span>{t('loans.newLoan')}</span>
                </button>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">{t('loans.totalActiveLoans')}</p>
                            <p className="text-2xl font-bold text-white mt-1">{loans.filter(l => l.status === 'ACTIVE').length}</p>
                        </div>
                        <div className="p-3 bg-primary-500/20 rounded-xl">
                            <Clock className="w-6 h-6 text-primary-400" />
                        </div>
                    </div>
                </div>
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">{t('loans.totalDebt')}</p>
                            <p className="text-2xl font-bold text-white mt-1">
                                ${loans.filter(l => l.status === 'ACTIVE').reduce((sum, l) => sum + l.currentSum, 0).toLocaleString()}
                            </p>
                        </div>
                        <div className="p-3 bg-red-500/20 rounded-xl">
                            <DollarSign className="w-6 h-6 text-red-400" />
                        </div>
                    </div>
                </div>
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">{t('loans.closedLoans')}</p>
                            <p className="text-2xl font-bold text-white mt-1">{loans.filter(l => l.status === 'CLOSED').length}</p>
                        </div>
                        <div className="p-3 bg-green-500/20 rounded-xl">
                            <CheckCircle className="w-6 h-6 text-green-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Loans Table */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">{t('loans.client')}</th>
                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">{t('loans.startSum')}</th>
                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">{t('loans.currentSum')}</th>
                            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">{t('loans.dailyPercent')}</th>
                            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">{t('loans.status')}</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">{t('loans.created')}</th>
                            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">{t('loans.actions')}</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                        {loans.map((loan) => (
                            <tr key={loan.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 text-white font-medium">{loan.clientName}</td>
                                <td className="px-6 py-4 text-right text-gray-300">${loan.startSum.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right text-yellow-400 font-semibold">
                                    ${loan.currentSum.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-center text-gray-300">{loan.dailyPercent}%</td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(loan.status)}`}>
                                        {loan.status === 'ACTIVE' ? t('loans.active') : t('loans.closed')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-400 text-sm">
                                    {new Date(loan.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex items-center justify-center space-x-2">
                                        <button
                                            onClick={() => {
                                                setSelectedLoanForHistory({ id: loan.id, name: loan.clientName });
                                            }}
                                            className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors text-sm flex items-center space-x-1"
                                        >
                                            <History className="w-3 h-3" />
                                            <span>{t('loans.history')}</span>
                                        </button>

                                        {loan.status === 'ACTIVE' && (
                                            <>
                                                <button
                                                    onClick={() => {
                                                        setSelectedLoan(loan);
                                                        setShowIncreaseModal(true);
                                                    }}
                                                    className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors text-sm flex items-center space-x-1"
                                                >
                                                    <TrendingUp className="w-3 h-3" />
                                                    <span>Increase</span>
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setSelectedLoan(loan);
                                                        setShowPaymentModal(true);
                                                    }}
                                                    className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors text-sm"
                                                >
                                                    {t('loans.payment')}
                                                </button>
                                                <button
                                                    onClick={() => handleCloseLoan(loan)}
                                                    className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm"
                                                >
                                                    {t('loans.close')}
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                    {loans.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-400">{t('loans.noLoans')}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Loan Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-white">{t('loans.newLoan')}</h2>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('loans.clientNickname')} *</label>
                                <input
                                    type="text"
                                    placeholder={t('loans.clientPlaceholder')}
                                    value={formData.clientNickname}
                                    onChange={(e) => setFormData({ ...formData, clientNickname: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('loans.loanAmount')} *</label>
                                <input
                                    type="text"
                                    placeholder={t('loans.LoanPlaceHolder')}
                                    value={formData.amountDisplay || (formData.amount > 0 ? formatNumber(formData.amount) : '')}
                                    onChange={(e) => {
                                        const rawValue = e.target.value.replace(/\s/g, '');
                                        const numValue = parseFloat(rawValue);
                                        if (!isNaN(numValue)) {
                                            setFormData({
                                                ...formData,
                                                amount: numValue,
                                                amountDisplay: formatNumber(numValue)
                                            });
                                        } else if (rawValue === '') {
                                            setFormData({ ...formData, amount: 0, amountDisplay: '' });
                                        }
                                    }}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('loans.dailyPercent')} (%)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={formData.dailyPercent}
                                    onChange={(e) => setFormData({ ...formData, dailyPercent: parseFloat(e.target.value) })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">{t('loans.interestAuto')}</p>
                            </div>
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                >
                                    {t('common.cancel')}
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:shadow-lg transition-all"
                                >
                                    {t('loans.createLoan')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Increase Loan Modal */}
            {showIncreaseModal && selectedLoan && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-white">Increase Loan Amount</h2>
                            <button onClick={() => {
                                setShowIncreaseModal(false);
                                setSelectedLoan(null);
                                setIncreaseAmount(0);
                            }} className="text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-gray-700/50 rounded-lg p-4">
                                <p className="text-gray-400 text-sm">Client</p>
                                <p className="text-white font-semibold">{selectedLoan.clientName}</p>
                                <p className="text-gray-400 text-sm mt-2">Current Loan Amount</p>
                                <p className="text-yellow-400 text-2xl font-bold">${selectedLoan.currentSum.toLocaleString()}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Additional Amount</label>
                                <input
                                    type="text"
                                    placeholder="Enter amount to add"
                                    value={increaseAmountDisplay || (increaseAmount > 0 ? formatNumber(increaseAmount) : '')}
                                    onChange={(e) => {
                                        const rawValue = e.target.value.replace(/\s/g, '');
                                        const numValue = parseFloat(rawValue);
                                        if (!isNaN(numValue)) {
                                            setIncreaseAmount(numValue);
                                            setIncreaseAmountDisplay(formatNumber(numValue));
                                        } else if (rawValue === '') {
                                            setIncreaseAmount(0);
                                            setIncreaseAmountDisplay('');
                                        }
                                    }}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    autoFocus
                                />
                            </div>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => {
                                        setShowIncreaseModal(false);
                                        setSelectedLoan(null);
                                        setIncreaseAmount(0);
                                    }}
                                    className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleIncrease}
                                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                                >
                                    Increase Loan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Payment Modal */}
            {showPaymentModal && selectedLoan && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-white">{t('loans.makePayment')}</h2>
                            <button onClick={() => {
                                setShowPaymentModal(false);
                                setSelectedLoan(null);
                                setPaymentAmount(0);
                            }} className="text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-gray-700/50 rounded-lg p-4">
                                <p className="text-gray-400 text-sm">{t('loans.client')}</p>
                                <p className="text-white font-semibold">{selectedLoan.clientName}</p>
                                <p className="text-gray-400 text-sm mt-2">{t('loans.currentDebt')}</p>
                                <p className="text-yellow-400 text-2xl font-bold">${selectedLoan.currentSum.toLocaleString()}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('loans.paymentAmount')}</label>
                                <input
                                    type="text"
                                    placeholder={t('loans.amountPlaceholder')}
                                    value={paymentAmountDisplay || (paymentAmount > 0 ? formatNumber(paymentAmount) : '')}
                                    onChange={(e) => {
                                        const rawValue = e.target.value.replace(/\s/g, '');
                                        const numValue = parseFloat(rawValue);
                                        if (!isNaN(numValue)) {
                                            setPaymentAmount(numValue);
                                            setPaymentAmountDisplay(formatNumber(numValue));
                                        } else if (rawValue === '') {
                                            setPaymentAmount(0);
                                            setPaymentAmountDisplay('');
                                        }
                                    }}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    autoFocus
                                />
                            </div>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => {
                                        setShowPaymentModal(false);
                                        setSelectedLoan(null);
                                        setPaymentAmount(0);
                                    }}
                                    className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                >
                                    {t('common.cancel')}
                                </button>
                                <button
                                    onClick={handlePayment}
                                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all"
                                >
                                    {t('loans.processPayment')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Loan History Modal */}
            {selectedLoanForHistory && (
                <LoanHistoryModal
                    loanId={selectedLoanForHistory.id}
                    loanName={selectedLoanForHistory.name}
                    onClose={() => setSelectedLoanForHistory(null)}
                />
            )}
        </div>
    );
};

export default Loans;
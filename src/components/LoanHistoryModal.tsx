import { useEffect } from 'react';
import { X, TrendingUp, TrendingDown, DollarSign, Percent, History } from 'lucide-react';
import { useLoanStore } from '../store/useLoanStore';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../utils/formatNumber';

interface LoanHistoryModalProps {
    loanId: number;
    loanName: string;
    onClose: () => void;
}

const LoanHistoryModal = ({ loanId, loanName, onClose }: LoanHistoryModalProps) => {
    const { t } = useTranslation();
    const { loanHistory, loadingHistory, fetchLoanHistory } = useLoanStore();

    useEffect(() => {
        fetchLoanHistory(loanId);
    }, [loanId]);

    const getOperationIcon = (type: string) => {
        switch (type) {
            case 'CREATE':
                return <DollarSign className="w-5 h-5 text-green-400" />;
            case 'PERCENT_ADD':
                return <Percent className="w-5 h-5 text-yellow-400" />;
            case 'PAYMENT':
                return <TrendingUp className="w-5 h-5 text-blue-400" />;
            case 'RATE_CHANGE':
                return <TrendingDown className="w-5 h-5 text-orange-400" />;
            case 'CLOSE':
                return <X className="w-5 h-5 text-red-400" />;
            case 'INCREASE':
                return <TrendingUp className="w-5 h-5 text-purple-400" />;
            default:
                return <History className="w-5 h-5 text-gray-400" />;
        }
    };

    const getOperationColor = (type: string) => {
        switch (type) {
            case 'CREATE':
                return 'bg-green-500/10 border-green-500/20';
            case 'PERCENT_ADD':
                return 'bg-yellow-500/10 border-yellow-500/20';
            case 'PAYMENT':
                return 'bg-blue-500/10 border-blue-500/20';
            case 'RATE_CHANGE':
                return 'bg-orange-500/10 border-orange-500/20';
            case 'CLOSE':
                return 'bg-red-500/10 border-red-500/20';
            case 'INCREASE':
                return 'bg-purple-500/10 border-purple-500/20';
            default:
                return 'bg-gray-500/10 border-gray-500/20';
        }
    };

    const getOperationName = (type: string) => {
        switch (type) {
            case 'CREATE':
                return t('loans.LoanCreated');
            case 'PERCENT_ADD':
                return t('loans.InterestAdded');
            case 'PAYMENT':
                return t('loans.PaymentMade');
            case 'RATE_CHANGE':
                return t('loans.RateChanged');
            case 'CLOSE':
                return t('loans.LoanClosed');
            case 'INCREASE':
                return t('loans.LoanIncreased');
            default:
                return type;
        }
    };

    const getTotalPaid = () => {
        return loanHistory
            .filter(op => op.type === 'PAYMENT')
            .reduce((sum, op) => sum + (op.amount || 0), 0);
    };

    const getTotalInterest = () => {
        return loanHistory
            .filter(op => op.type === 'PERCENT_ADD')
            .reduce((sum, op) => sum + (op.amount || 0), 0);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-gray-800 rounded-2xl w-full max-w-3xl max-h-[80vh] flex flex-col border border-white/10">
                <div className="flex justify-between items-center p-6 border-b border-white/10">
                    <div>
                        <h2 className="text-2xl font-bold text-white">{t('loans.historyTitle')}</h2>
                        <p className="text-gray-400 text-sm mt-1">{loanName}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <X className="w-6 h-6 text-gray-400" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {loadingHistory ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-500 border-t-transparent"></div>
                        </div>
                    ) : loanHistory.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-400">No operations found</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-700/50 rounded-lg p-4">
                                    <p className="text-gray-400 text-sm">{t('loans.TotalPaid')}</p>
                                    <p className="text-2xl font-bold text-green-400">${formatNumber(getTotalPaid())}</p>
                                </div>
                                <div className="bg-gray-700/50 rounded-lg p-4">
                                    <p className="text-gray-400 text-sm">{t('loans.TotalInterest')}</p>
                                    <p className="text-2xl font-bold text-yellow-400">${formatNumber(getTotalInterest())}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {loanHistory.map((operation) => (
                                    <div
                                        key={operation.id}
                                        className={`p-4 rounded-lg border ${getOperationColor(operation.type)} transition-all hover:scale-[1.01]`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start space-x-3">
                                                <div className="mt-1">{getOperationIcon(operation.type)}</div>
                                                <div>
                                                    <div className="flex items-center space-x-2">
                                                        <span className="font-semibold text-white">{getOperationName(operation.type)}</span>
                                                        <span className="text-xs text-gray-500">
                                                            {new Date(operation.createdAt).toLocaleString('ru-RU')}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-400 mt-1">{operation.description}</p>
                                                    {operation.amount && operation.amount !== 0 && (
                                                        <p className="text-sm mt-2">
                                                            {operation.type === 'PAYMENT' && (
                                                                <span className="text-blue-400">Amount: ${formatNumber(operation.amount)}</span>
                                                            )}
                                                            {operation.type === 'PERCENT_ADD' && (
                                                                <span className="text-yellow-400">Interest: ${formatNumber(operation.amount)}</span>
                                                            )}
                                                            {operation.type === 'RATE_CHANGE' && (
                                                                <span className="text-orange-400">New Rate: {operation.amount}%</span>
                                                            )}
                                                            {operation.type === 'CREATE' && (
                                                                <span className="text-green-400">Amount: ${formatNumber(operation.amount)}</span>
                                                            )}
                                                            {operation.type === 'INCREASE' && (
                                                                <span className="text-purple-400">Added: ${formatNumber(operation.amount)}</span>
                                                            )}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-gray-500">{t('loans.Balanceafter')}</p>
                                                <p className="font-semibold text-white">${formatNumber(operation.newBalance)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="p-6 border-t border-white/10">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Total operations: {loanHistory.length}</span>
                        <span className="text-gray-400">Total paid: ${formatNumber(getTotalPaid())}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoanHistoryModal;
import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, TrendingUp, TrendingDown, X, Image as ImageIcon, Search, Filter, Grid3x3, List } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../utils/formatNumber';
import { useSearchParams } from 'react-router-dom';

// В компоненте Products, после всех useState добавьте:
const Products = () => {
    const { t } = useTranslation();
    const { products, loading, fetchProducts, addProduct, updateProduct, updateQuantity, deleteProduct } = useProductStore();
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [submitting, setSubmitting] = useState(false);
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>('');

    // Фильтры
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('asc');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [showFilters, setShowFilters] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        buyPrice: 0,
        sellPrice: 0,
        description: ''
    });
    const [searchParams] = useSearchParams();

    useEffect(() => {
        fetchProducts();

        // Проверяем параметр URL для автоматического открытия модалки
        const action = searchParams.get('action');
        if (action === 'add') {
            setShowModal(true);
            // Убираем параметр из URL без перезагрузки
            window.history.replaceState({}, '', '/products');
        }
    }, []);
    useEffect(() => {
        fetchProducts();
    }, []);

    // Получаем уникальные категории
    const categories = ['all', ...new Set(products.map(p => p.category).filter(c => c && c !== ''))];

    // Фильтрация и сортировка товаров
    const filteredProducts = products
        .filter(product => {
            // Поиск по названию
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            // Фильтр по категории
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            let comparison = 0;
            switch (sortBy) {
                case 'name':
                    comparison = a.name.localeCompare(b.name);
                    break;
                case 'price':
                    comparison = a.sellPrice - b.sellPrice;
                    break;
                case 'quantity':
                    comparison = a.quantity - b.quantity;
                    break;
                case 'profit':
                    comparison = (a.sellPrice - a.buyPrice) - (b.sellPrice - b.buyPrice);
                    break;
                default:
                    comparison = 0;
            }
            return sortOrder === 'asc' ? comparison : -comparison;
        });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error(t('products.nameRequired'));
            return;
        }

        if (formData.buyPrice <= 0 || formData.sellPrice <= 0) {
            toast.error(t('products.pricesRequired'));
            return;
        }

        if (formData.sellPrice <= formData.buyPrice) {
            toast.error(t('products.priceInvalid'));
            return;
        }

        setSubmitting(true);
        try {
            const submitData = new FormData();
            const productJson = {
                name: formData.name,
                category: formData.category,
                buyPrice: formData.buyPrice,
                sellPrice: formData.sellPrice,
                description: formData.description
            };
            submitData.append('product', new Blob([JSON.stringify(productJson)], { type: 'application/json' }));
            if (selectedImage) {
                submitData.append('image', selectedImage);
            }
            await addProduct(submitData);
            setShowModal(false);
            resetForm();
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingProduct) return;

        setSubmitting(true);
        try {
            const submitData = new FormData();
            const productJson = {
                name: formData.name,
                category: formData.category,
                buyPrice: formData.buyPrice,
                sellPrice: formData.sellPrice,
                description: formData.description
            };
            submitData.append('product', new Blob([JSON.stringify(productJson)], { type: 'application/json' }));
            if (selectedImage) {
                submitData.append('image', selectedImage);
            }
            await updateProduct(editingProduct.id, submitData);
            setShowEditModal(false);
            resetForm();
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (product: any) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            category: product.category || '',
            buyPrice: product.buyPrice,
            sellPrice: product.sellPrice,
            description: product.description || ''
        });
        if (product.imageUrl) {
            setImagePreview(`http://localhost:8081${product.imageUrl}`);
        }
        setShowEditModal(true);
    };

    const resetForm = () => {
        setFormData({ name: '', category: '', buyPrice: 0, sellPrice: 0, description: '' });
        setSelectedImage(null);
        setImagePreview('');
        setEditingProduct(null);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleQuantityChange = async (id: number, currentQuantity: number, change: number) => {
        const newQuantity = currentQuantity + change;
        if (newQuantity < 0) {
            toast.error(t('products.quantityNegative'));
            return;
        }
        await updateQuantity(id, change);
    };

    const handleDelete = async (id: number, name: string) => {
        if (confirm(t('products.confirmDelete', { name }))) {
            await deleteProduct(id);
        }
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
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{t('products.title')}</h1>
                    <p className="text-gray-400">{t('products.subtitle')}</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-200 flex items-center space-x-2"
                >
                    <Plus className="w-5 h-5" />
                    <span>{t('products.addProduct')}</span>
                </button>
            </div>

            {/* Search and Filters */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 border border-white/10">
                <div className="flex flex-wrap gap-4 items-center">
                    {/* Search */}
                    <div className="flex-1 min-w-[200px]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Поиск товаров..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                            />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500"
                    >
                        <option value="all">Все категории</option>
                        {categories.filter(c => c !== 'all').map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>

                    {/* Sort By */}
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500"
                    >
                        <option value="name">По названию</option>
                        <option value="price">По цене</option>
                        <option value="quantity">По количеству</option>
                        <option value="profit">По прибыли</option>
                    </select>

                    {/* Sort Order */}
                    <button
                        onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                        className="px-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white hover:bg-gray-700/50 transition-colors"
                    >
                        {sortOrder === 'asc' ? '↑ Возрастание' : '↓ Убывание'}
                    </button>

                    {/* View Mode */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary-500/20 text-primary-400' : 'bg-gray-800/50 text-gray-400 hover:text-white'}`}
                        >
                            <Grid3x3 className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary-500/20 text-primary-400' : 'bg-gray-800/50 text-gray-400 hover:text-white'}`}
                        >
                            <List className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Results count */}
                <div className="mt-3 text-sm text-gray-400">
                    Найдено: {filteredProducts.length} товаров
                </div>
            </div>

            {/* Products Display */}
            {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300 group"
                        >
                            {/* Image */}
                            <div className="relative h-48 bg-gray-800/50 overflow-hidden">
                                {product.imageUrl ? (
                                    <img
                                        src={`http://localhost:8081${product.imageUrl}`}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <ImageIcon className="w-12 h-12 text-gray-600" />
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-white mb-1 truncate">{product.name}</h3>
                                {product.category && (
                                    <p className="text-sm text-primary-400 mb-2">{product.category}</p>
                                )}
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-gray-400">{t('products.buyPrice')}:</span>
                                    <span className="text-white font-medium">${formatNumber(product.buyPrice)}</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-gray-400">{t('products.sellPrice')}:</span>
                                    <span className="text-white font-medium">${formatNumber(product.sellPrice)}</span>
                                </div>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-sm text-gray-400">{t('products.quantity')}:</span>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => handleQuantityChange(product.id, product.quantity, -1)}
                                            className="p-1 hover:bg-red-500/20 rounded transition-colors"
                                        >
                                            <TrendingDown className="w-4 h-4 text-red-400" />
                                        </button>
                                        <span className="text-white font-bold min-w-[3rem] text-center">{product.quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(product.id, product.quantity, 1)}
                                            className="p-1 hover:bg-green-500/20 rounded transition-colors"
                                        >
                                            <TrendingUp className="w-4 h-4 text-green-400" />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center pt-3 border-t border-white/10">
                                    <div>
                                        <p className="text-xs text-gray-400">{t('products.profit')}</p>
                                        <p className="text-green-400 font-semibold">
                                            ${formatNumber((product.sellPrice - product.buyPrice) * product.quantity)}
                                        </p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => handleEdit(product)}
                                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4 text-blue-400" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.id, product.name)}
                                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4 text-red-400" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                /* List View */
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Фото</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">{t('products.name')}</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">{t('products.category')}</th>
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">{t('products.quantity')}</th>
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">{t('products.buyPrice')}</th>
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">{t('products.sellPrice')}</th>
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">{t('products.profit')}</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">{t('products.actions')}</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="w-12 h-12 bg-gray-800 rounded-lg overflow-hidden">
                                            {product.imageUrl ? (
                                                <img
                                                    src={`http://localhost:8081${product.imageUrl}`}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <ImageIcon className="w-6 h-6 text-gray-600" />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-white font-medium">{product.name}</td>
                                    <td className="px-6 py-4 text-gray-300">{product.category || '-'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button
                                                onClick={() => handleQuantityChange(product.id, product.quantity, -1)}
                                                className="p-1 hover:bg-red-500/20 rounded transition-colors"
                                            >
                                                <TrendingDown className="w-4 h-4 text-red-400" />
                                            </button>
                                            <span className="text-white font-medium min-w-[3rem] text-center">{product.quantity}</span>
                                            <button
                                                onClick={() => handleQuantityChange(product.id, product.quantity, 1)}
                                                className="p-1 hover:bg-green-500/20 rounded transition-colors"
                                            >
                                                <TrendingUp className="w-4 h-4 text-green-400" />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right text-gray-300">${formatNumber(product.buyPrice)}</td>
                                    <td className="px-6 py-4 text-right text-gray-300">${formatNumber(product.sellPrice)}</td>
                                    <td className="px-6 py-4 text-right text-green-400">
                                        ${formatNumber((product.sellPrice - product.buyPrice) * product.quantity)}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center space-x-2">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                            >
                                                <Edit2 className="w-4 h-4 text-blue-400" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id, product.name)}
                                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-400" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-400">Товары не найдены</p>
                </div>
            )}

            {/* Create Product Modal (остается без изменений) */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-white">{t('products.addProduct')}</h2>
                            <button onClick={() => { setShowModal(false); resetForm(); }} className="text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.name')} *</label>
                                <input
                                    type="text"
                                    placeholder={t('products.namePlaceholder')}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.category')}</label>
                                <input
                                    type="text"
                                    placeholder={t('products.categoryPlaceholder')}
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.buyPrice')} *</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.buyPrice || ''}
                                        onChange={(e) => setFormData({ ...formData, buyPrice: parseFloat(e.target.value) || 0 })}
                                        className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.sellPrice')} *</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.sellPrice || ''}
                                        onChange={(e) => setFormData({ ...formData, sellPrice: parseFloat(e.target.value) || 0 })}
                                        className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.description')}</label>
                                <textarea
                                    placeholder={t('products.descriptionPlaceholder')}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Фото товара</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-500 file:text-white hover:file:bg-primary-600"
                                />
                                {imagePreview && (
                                    <div className="mt-2">
                                        <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
                                    </div>
                                )}
                            </div>
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => { setShowModal(false); resetForm(); }}
                                    className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                    disabled={submitting}
                                >
                                    {t('common.cancel')}
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                                >
                                    {submitting ? t('common.creating') : t('common.create')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Product Modal (аналогично Create) */}
            {showEditModal && editingProduct && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
                    <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-white">Редактировать товар</h2>
                            <button onClick={() => { setShowEditModal(false); resetForm(); }} className="text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            {/* Те же поля, что и в create */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.name')} *</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.category')}</label>
                                <input
                                    type="text"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.buyPrice')} *</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.buyPrice || ''}
                                        onChange={(e) => setFormData({ ...formData, buyPrice: parseFloat(e.target.value) || 0 })}
                                        className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.sellPrice')} *</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.sellPrice || ''}
                                        onChange={(e) => setFormData({ ...formData, sellPrice: parseFloat(e.target.value) || 0 })}
                                        className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('products.description')}</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Фото товара</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-500 file:text-white hover:file:bg-primary-600"
                                />
                                {imagePreview && (
                                    <div className="mt-2">
                                        <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
                                    </div>
                                )}
                            </div>
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => { setShowEditModal(false); resetForm(); }}
                                    className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                    disabled={submitting}
                                >
                                    {t('common.cancel')}
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                                >
                                    {submitting ? 'Сохранение...' : 'Сохранить'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
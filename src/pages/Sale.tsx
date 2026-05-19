import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingCart, X } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';
import { productsApi } from '../api/products';
import toast from 'react-hot-toast';
import { formatNumber } from '../utils/formatNumber';

interface CartItem {
    productId: number;
    name: string;
    quantity: number;
    price: number;
    total: number;
    maxQuantity: number;
}

const Sale = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { products, fetchProducts } = useProductStore();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedProductId, setSelectedProductId] = useState<number>(0);
    const [quantity, setQuantity] = useState(1);
    const [price, setPrice] = useState(0);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddToCart = () => {
        if (!selectedProductId) {
            toast.error('Выберите товар');
            return;
        }
        if (quantity <= 0) {
            toast.error('Количество должно быть больше 0');
            return;
        }

        const product = products.find(p => p.id === selectedProductId);
        if (!product) return;

        if (quantity > product.quantity) {
            toast.error(`Недостаточно товара на складе. Доступно: ${product.quantity}`);
            return;
        }

        const salePrice = price || product.sellPrice;

        const existingItem = cart.find(item => item.productId === selectedProductId);
        const newQuantity = existingItem ? existingItem.quantity + quantity : quantity;

        if (newQuantity > product.quantity) {
            toast.error(`Недостаточно товара на складе. Доступно: ${product.quantity}`);
            return;
        }

        if (existingItem) {
            setCart(cart.map(item =>
                item.productId === selectedProductId
                    ? {
                        ...item,
                        quantity: newQuantity,
                        total: newQuantity * salePrice
                    }
                    : item
            ));
        } else {
            setCart([...cart, {
                productId: selectedProductId,
                name: product.name,
                quantity: quantity,
                price: salePrice,
                total: quantity * salePrice,
                maxQuantity: product.quantity
            }]);
        }

        setSelectedProductId(0);
        setQuantity(1);
        setPrice(0);
        toast.success('Товар добавлен в корзину');
    };

    const handleUpdateQuantity = (productId: number, newQuantity: number) => {
        if (newQuantity <= 0) {
            handleRemoveFromCart(productId);
            return;
        }

        const item = cart.find(i => i.productId === productId);
        const product = products.find(p => p.id === productId);

        if (product && newQuantity > product.quantity) {
            toast.error(`Недостаточно товара. Доступно: ${product.quantity}`);
            return;
        }

        if (item) {
            setCart(cart.map(i =>
                i.productId === productId
                    ? { ...i, quantity: newQuantity, total: newQuantity * i.price }
                    : i
            ));
        }
    };

    const handleRemoveFromCart = (productId: number) => {
        setCart(cart.filter(item => item.productId !== productId));
    };

    const handleSubmit = async () => {
        if (cart.length === 0) {
            toast.error('Корзина пуста');
            return;
        }

        setSubmitting(true);
        try {
            for (const item of cart) {
                await productsApi.updateQuantity(item.productId, -item.quantity);
            }
            toast.success('Продажа оформлена успешно!');
            setCart([]);
            fetchProducts();
            setTimeout(() => navigate('/products'), 2000);
        } catch (error) {
            toast.error('Ошибка при оформлении продажи');
        } finally {
            setSubmitting(false);
        }
    };

    const totalAmount = cart.reduce((sum, item) => sum + item.total, 0);
    const totalProfit = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.productId);
        const profitPerItem = item.price - (product?.buyPrice || 0);
        return sum + (profitPerItem * item.quantity);
    }, 0);

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Продажа товаров</h1>
                <p className="text-gray-400">Оформите продажу товаров клиентам</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <h2 className="text-xl font-semibold text-white mb-4">Добавить товар</h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Товар</label>
                            <select
                                value={selectedProductId}
                                onChange={(e) => {
                                    const id = Number(e.target.value);
                                    setSelectedProductId(id);
                                    const product = products.find(p => p.id === id);
                                    if (product) {
                                        setPrice(product.sellPrice);
                                    }
                                }}
                                className="w-full px-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500"
                            >
                                <option value={0}>Выберите товар</option>
                                {products.filter(p => p.quantity > 0).map(product => (
                                    <option key={product.id} value={product.id}>
                                        {product.name} (В наличии: {product.quantity}, Цена: ${formatNumber(product.sellPrice)})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Количество</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                min="1"
                                className="w-full px-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Цена продажи ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                className="w-full px-4 py-2 bg-gray-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-500"
                            />
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="w-full px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            Добавить в корзину
                        </button>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                    <h2 className="text-xl font-semibold text-white mb-4 flex items-center justify-between">
                        Корзина
                        <span className="text-sm text-gray-400">{cart.length} товаров</span>
                    </h2>

                    {cart.length === 0 ? (
                        <p className="text-gray-400 text-center py-8">Корзина пуста</p>
                    ) : (
                        <>
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                                {cart.map((item) => (
                                    <div key={item.productId} className="bg-gray-800/50 rounded-lg p-3">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <p className="text-white font-medium">{item.name}</p>
                                                <p className="text-sm text-gray-400">${formatNumber(item.price)} / шт</p>
                                            </div>
                                            <button
                                                onClick={() => handleRemoveFromCart(item.productId)}
                                                className="p-1 hover:bg-red-500/20 rounded transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-400" />
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                                                    className="p-1 hover:bg-white/10 rounded"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="text-white min-w-[3rem] text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                                                    className="p-1 hover:bg-white/10 rounded"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <p className="text-yellow-400 font-semibold">${formatNumber(item.total)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-white/10 mt-4 pt-4 space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400">Итого:</span>
                                    <span className="text-2xl font-bold text-white">${formatNumber(totalAmount)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400">Прибыль:</span>
                                    <span className="text-lg font-semibold text-green-400">+${formatNumber(totalProfit)}</span>
                                </div>
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                                >
                                    {submitting ? 'Оформление...' : 'Оформить продажу'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sale;
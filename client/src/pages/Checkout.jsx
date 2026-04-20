import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

const API_URL = 'http://localhost:5000/api';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: ''
  });

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="text-6xl mb-4">📭</div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Корзина пуста</h2>
        <button
          onClick={() => navigate('/catalog')}
          className="px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold"
        >
          Вернуться в меню
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          items: cart,
          totalPrice: getTotalPrice(),
          customerInfo: formData
        })
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        clearCart();
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        setError(data.message || 'Error placing order');
      }
    } catch (err) {
      setError('Error submitting order');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Заказ принят!</h2>
        <p className="text-slate-600 mb-6">Спасибо за ваш заказ. Мы свяжемся с вами в ближайшее время.</p>
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
          <p className="text-sm text-green-700">Номер заказа: <strong>ORD-{Date.now()}</strong></p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Оформление заказа</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Форма */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="bg-white/95 backdrop-blur-sm p-8 rounded-xl border border-slate-200/50">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Ваши данные</h2>

            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">Имя</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  placeholder="Иван Петров"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">Телефон</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  placeholder="+7 (999) 123-45-67"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">Адрес доставки</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  placeholder="Улица, дом, квартира"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 disabled:opacity-50 transition"
            >
              {loading ? 'Обработка...' : 'Подтвердить заказ'}
            </button>
          </div>
        </form>

        {/* Итог */}
        <div className="lg:col-span-1">
          <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl border border-slate-200/50 sticky top-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Итоговая сумма</h2>

            <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm border-b border-slate-100 pb-2 last:border-0">
                  <span className="text-slate-600">
                    {item.title} x{item.quantity}
                  </span>
                  <span className="font-semibold text-slate-900">{item.price * item.quantity}₸</span>
                </div>
              ))}
            </div>

            <div className="border-t border-b border-slate-200 py-4 mb-4 space-y-2">
              <div className="flex justify-between text-slate-700">
                <span>Товары</span>
                <span className="font-semibold">{getTotalPrice()}₸</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Доставка</span>
                <span>Бесплатно</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold text-slate-900 mb-6">
              <span>Итого</span>
              <span>{getTotalPrice()}₸</span>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-3 text-sm text-blue-700 rounded-lg">
              ✓ Доставка в течение 2-3 часов в пределах города
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
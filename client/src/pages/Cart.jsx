import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import Minus from '../icons/Minus';
import Plus from '../icons/Plus';
import Check from '../icons/Check';
import ShoppingCart from '../icons/ShoppingCart';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const totalPrice = getTotalPrice();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/95 backdrop-blur-sm p-12 rounded-xl text-center border border-slate-200/50">
          <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-slate-400" />
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Ваша корзина пуста</h2>
          <p className="text-slate-600 mb-8">Добавьте блюда, чтобы начать покупки</p>
          <Link
            to="/catalog"
            className="inline-block px-8 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition"
          >
            Продолжить покупки
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Ваша корзина</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Товары */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white/95 backdrop-blur-sm p-6 rounded-lg border border-slate-200/50 flex gap-4">
              {/* Изображение */}
              <div className="w-24 h-24 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center text-3xl">
                🍽️
              </div>

              {/* Информация */}
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-600 mb-3">{item.category}</p>
                <p className="text-slate-900 font-bold text-lg">{item.price}₸</p>
              </div>

              {/* Управление */}
              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-700 font-semibold transition text-sm"
                >
                  Удалить
                </button>

                <div className="flex items-center gap-2 bg-slate-100 p-2 rounded">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-2 py-1 hover:bg-white rounded font-semibold transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold w-6 text-center text-slate-900">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 hover:bg-white rounded font-semibold transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-500">Итого</p>
                  <p className="font-bold text-lg text-slate-900">{item.price * item.quantity}₸</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Итог */}
        <div className="lg:col-span-1">
          <div className="bg-white/95 backdrop-blur-sm p-6 rounded-lg border border-slate-200/50 sticky top-24 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Итоговая сумма</h2>

            <div className="border-t border-b border-slate-200 py-4 space-y-2">
              <div className="flex justify-between text-slate-700">
                <span>Товары:</span>
                <span className="font-semibold text-slate-900">{totalPrice}₸</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Доставка:</span>
                <span>Бесплатно</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold text-slate-900">
              <span>Итого:</span>
              <span>{totalPrice}₽</span>
            </div>

            <Link
              to="/checkout"
              className="block w-full bg-slate-900 text-white py-3 rounded-lg font-semibold text-center hover:bg-slate-800 transition"
            >
              Оформить заказ
            </Link>

            <button
              onClick={clearCart}
              className="w-full bg-slate-100 text-slate-700 py-2 rounded-lg font-semibold hover:bg-slate-200 transition"
            >
              Очистить корзину
            </button>

            <Link
              to="/catalog"
              className="block w-full text-center text-slate-600 hover:text-slate-900 py-2 font-semibold"
            >
              Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
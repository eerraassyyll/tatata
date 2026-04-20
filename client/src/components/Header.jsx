import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import AuthModal from './AuthModal';
import ShoppingCart from '../icons/ShoppingCart';
import Utensils from '../icons/Utensils';

export default function Header() {
  const { getTotalItems } = useCart();
  const { user, logout, login, register } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const totalItems = getTotalItems();

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          {/* Лого */}
          <Link to="/catalog" className="flex items-center gap-2 hover:opacity-80 transition">
            <Utensils className="w-6 h-6" />
            <span className="text-xl font-bold text-slate-800">Бисквит</span>
          </Link>

          {/* Меню */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/catalog" className="text-slate-700 hover:text-slate-900 transition font-medium">
              Меню
            </Link>
            <Link to="/admin" className="text-slate-700 hover:text-slate-900 transition font-medium">
              Админ
            </Link>
          </div>

          {/* Действия */}
          <div className="flex items-center gap-4">
            {/* Поиск */}
            <div className="hidden md:flex">
              <input
                type="text"
                placeholder="Поиск..."
                className="px-4 py-2 bg-slate-100 border-0 rounded-lg text-sm focus:outline-none focus:bg-slate-200"
              />
            </div>

            {/* Корзина */}
            <Link
              to="/cart"
              className="relative text-slate-700 hover:text-slate-900 transition"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Аутентификация */}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-700">{user.name}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 transition font-medium text-sm"
                >
                  Выйти
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition font-medium text-sm"
              >
                Заказать
              </button>
            )}
          </div>
        </div>
      </nav>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={login}
        onRegister={register}
      />
    </>
  );
}
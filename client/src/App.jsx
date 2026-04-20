import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import AdminDashboard from './components/AdminDashboard';
import ProductForm from './components/ProductForm';
import Utensils from './icons/Utensils';
import Phone from './icons/Phone';
import Mail from './icons/Mail';
import MapPin from './icons/MapPin';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/catalog" replace />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products/new" element={<ProductForm />} />
            <Route path="/admin/products/edit/:id" element={<ProductForm />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products/new" element={<ProductForm />} />
            <Route path="/admin/products/edit/:id" element={<ProductForm />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-slate-900 text-white py-12 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Utensils className="w-6 h-6" />
                  <h3 className="text-2xl font-bold">Бисквит</h3>
                </div>
                <p className="text-slate-300 text-sm">Свежая домашняя выпечка и блюда. Всегда вкусно, всегда свежо.</p>
              </div>

              {/* Hours */}
              <div>
                <h4 className="font-bold text-lg mb-3">Режим работы</h4>
                <div className="text-slate-300 text-sm space-y-1">
                  <p>Пн - Пт: 08:00 - 20:00</p>
                  <p>Сб - Вс: 09:00 - 18:00</p>
                  <p className="text-teal-400 font-semibold mt-2">Заказы до 19:00!</p>
                </div>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-bold text-lg mb-3">Контакты</h4>
                <div className="text-slate-300 text-sm space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <p>+7 (7162) 45-67-89</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <p>info@biscuit.kz</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <p>г. Кокшетау, ул. Абая, 45</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-700 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
                <p>&copy; 2024 Бисквит. Все права защищены.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                  <a href="/privacy" className="hover:text-white transition">Приватность</a>
                  <a href="/terms" className="hover:text-white transition">Условия</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
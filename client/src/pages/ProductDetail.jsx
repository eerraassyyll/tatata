import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import Check from '../icons/Check';
import Minus from '../icons/Minus';
import Plus from '../icons/Plus';

const API_URL = 'http://localhost:5000/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/products/${id}`);
        const data = await res.json();
        if (data.success) {
          setProduct(data.data);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError('Error loading product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800"></div>
        <p className="text-slate-600 mt-4">Загрузка товара...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <div className="text-xl text-red-600 mb-4">{error || 'Товар не найден'}</div>
        <button
          onClick={() => navigate('/catalog')}
          className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-800"
        >
          Вернуться в меню
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <button
        onClick={() => navigate('/catalog')}
        className="mb-6 text-slate-600 hover:text-slate-900 font-semibold text-sm"
      >
        ← Вернуться в меню
      </button>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image */}
          <div className="flex items-center justify-center">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 w-full aspect-square rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-bold">
                  {product.category}
                </span>
                {product.rating && (
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500 text-lg">★</span>
                    <span className="font-bold text-slate-900">{product.rating}</span>
                    <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.title}</h1>

              <p className="text-3xl text-slate-900 font-bold mb-6">
                {product.price}₸
              </p>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-lg mb-6">
                <h3 className="font-bold mb-3 text-slate-900">Описание</h3>
                <p className="text-slate-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.reviews && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                  <p className="text-sm text-green-700 flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Этот товар покупали {product.reviews} раз и получили положительные отзывы
                  </p>
                </div>
              )}
            </div>

            {/* Quantity & Button */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-100 p-3 rounded-lg w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-white px-4 py-2 rounded font-bold hover:bg-slate-200 transition flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-lg w-8 text-center text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-white px-4 py-2 rounded font-bold hover:bg-slate-200 transition flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {added ? <><Check className="w-5 h-5" /> Добавлено в корзину!</> : 'Добавить в корзину'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
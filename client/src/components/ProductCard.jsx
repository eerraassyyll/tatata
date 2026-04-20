import { Link } from 'react-router-dom';
import { useState } from 'react';
import Check from '../icons/Check';

export default function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    onAddToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white/90 backdrop-blur-sm rounded-xl overflow-hidden hover:shadow-lg transition h-full flex flex-col">
        {/* Изображение */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 aspect-square">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          <div className="absolute top-3 right-3 bg-slate-800 text-white px-3 py-1 rounded-full text-xs font-semibold opacity-90">
            {product.category}
          </div>
        </div>
        
        {/* Информация */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-bold text-base mb-2 line-clamp-2 text-slate-900 group-hover:text-slate-700 transition">
            {product.title}
          </h3>
          
          <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-grow">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold text-slate-900">
              {product.price}₸
            </span>
            {product.rating && (
              <div className="flex items-center gap-1">
                <span className="text-amber-500">★</span>
                <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-2.5 rounded-lg font-semibold transition text-sm flex items-center justify-center gap-2 ${
              added
                ? 'bg-green-100 text-green-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {added ? <><Check className="w-4 h-4" /> Добавлено</> : 'Добавить в корзину'}
          </button>
        </div>
      </div>
    </Link>
  );
}

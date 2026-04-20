import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';
import { useCart } from '../hooks/useCart';

const API_URL = 'http://localhost:5000/api';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const selectedCategory = searchParams.get('category') || '';
  const searchTerm = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory) params.append('category', selectedCategory);
        if (searchTerm) params.append('search', searchTerm);
        if (sortBy) params.append('sort', sortBy);

        const res = await fetch(`${API_URL}/products?${params}`);
        const data = await res.json();
        if (data.success) {
          setProducts(data.data);
        }
      } catch (err) {
        setError('Ошибка при загрузке блюд');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchTerm, sortBy]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_URL}/categories`);
        const data = await res.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (err) {
        console.error('Error loading categories');
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryChange = (category) => {
    setSearchParams(prev => {
      const new_params = new URLSearchParams(prev);
      if (category) {
        new_params.set('category', category);
      } else {
        new_params.delete('category');
      }
      return new_params;
    });
  };

  const handleSearchChange = (search) => {
    setSearchParams(prev => {
      const new_params = new URLSearchParams(prev);
      if (search) {
        new_params.set('search', search);
      } else {
        new_params.delete('search');
      }
      return new_params;
    });
  };

  const handleSortChange = (sort) => {
    setSearchParams(prev => {
      const new_params = new URLSearchParams(prev);
      if (sort) {
        new_params.set('sort', sort);
      } else {
        new_params.delete('sort');
      }
      return new_params;
    });
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Наше меню</h1>

      <Filter
        categories={categories}
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
        sortBy={sortBy}
        onCategoryChange={handleCategoryChange}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
      />

      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800"></div>
          </div>
          <p className="text-slate-600 mt-4">Загрузка блюд...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <div className="text-lg text-red-600">{error}</div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg text-slate-600">Блюда не найдены</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
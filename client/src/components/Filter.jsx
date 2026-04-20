export default function Filter({
  categories,
  selectedCategory,
  searchTerm,
  sortBy,
  onCategoryChange,
  onSearchChange,
  onSortChange
}) {
  return (
    <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl border border-slate-200/50 mb-8">
      <h3 className="font-bold text-lg mb-4 text-slate-900">Фильтр и поиск</h3>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Поиск */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700">Поиск</label>
          <input
            type="text"
            placeholder="Найти блюдо..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-slate-800"
          />
        </div>

        {/* Категория */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700">Категория</label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-slate-800"
          >
            <option value="">Все категории</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Сортировка */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700">Сортировка</label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-slate-800"
          >
            <option value="">По умолчанию</option>
            <option value="price_asc">Цена: низкая → высокая</option>
            <option value="price_desc">Цена: высокая → низкая</option>
            <option value="name">По названию</option>
          </select>
        </div>
      </div>
    </div>
  );
}

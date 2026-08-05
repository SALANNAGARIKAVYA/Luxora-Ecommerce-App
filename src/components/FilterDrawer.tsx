import React from 'react';
import { useApp } from '../context/AppContext';
import { X, SlidersHorizontal, Star, Check, RotateCcw } from 'lucide-react';

export const FilterDrawer: React.FC = () => {
  const { isFilterOpen, setIsFilterOpen, filters, setFilters, resetFilters, products } = useApp();

  if (!isFilterOpen) return null;

  const brands = Array.from(new Set(products.map(p => p.brand))) as string[];

  const handleBrandToggle = (brand: string) => {
    setFilters(prev => {
      const exists = prev.selectedBrands.includes(brand);
      if (exists) {
        return { ...prev, selectedBrands: prev.selectedBrands.filter(b => b !== brand) };
      } else {
        return { ...prev, selectedBrands: [...prev.selectedBrands, brand] };
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-zinc-950 h-full shadow-2xl border-l border-zinc-200 dark:border-zinc-800 flex flex-col justify-between p-6 overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-serif font-bold text-zinc-900 dark:text-white">
              Refine Catalog Filters
            </h3>
          </div>

          <button
            onClick={() => setIsFilterOpen(false)}
            className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-amber-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Form */}
        <div className="space-y-6 py-6 flex-1">
          {/* Sort By Option */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
              className="w-full p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-900 dark:text-white outline-none focus:border-amber-500"
            >
              <option value="popularity">Most Popular / Highly Rated</option>
              <option value="newest">New Luxury Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Customer Rating</option>
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-800 dark:text-zinc-200">
              <span className="uppercase tracking-wider">Max Price Filter</span>
              <span className="text-amber-500 font-mono text-sm">${filters.maxPrice}</span>
            </div>
            <input
              type="range"
              min="100"
              max="3000"
              step="50"
              value={filters.maxPrice}
              onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-zinc-400 font-mono">
              <span>$100</span>
              <span>$3,000+</span>
            </div>
          </div>

          {/* Brand Selection Checklist */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              Brands & Fashion Houses
            </label>
            <div className="space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar p-1">
              {brands.map(b => {
                const isChecked = filters.selectedBrands.includes(b);
                return (
                  <button
                    key={b}
                    onClick={() => handleBrandToggle(b)}
                    className="w-full flex items-center justify-between p-2 rounded-xl text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer transition-colors"
                  >
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">{b}</span>
                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? 'bg-amber-500 border-amber-500 text-zinc-950' : 'border-zinc-400'}`}>
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              Minimum Rating
            </label>
            <div className="flex items-center gap-2">
              {[4.0, 4.5, 4.8].map(r => (
                <button
                  key={r}
                  onClick={() => setFilters(prev => ({ ...prev, minRating: prev.minRating === r ? 0 : r }))}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    filters.minRating === r
                      ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                  <span>{r}+</span>
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Checkbox */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
            <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
              Show In-Stock Items Only
            </span>
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={e => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
              className="w-4 h-4 accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
          <button
            onClick={resetFilters}
            className="px-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-bold text-xs hover:border-amber-500 cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>

          <button
            onClick={() => setIsFilterOpen(false)}
            className="flex-1 py-3 rounded-2xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-xl shadow-amber-500/20 cursor-pointer hover:bg-amber-400"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import {
  Sparkles,
  Shirt,
  Smartphone,
  Gem,
  HeartHandshake,
  ShoppingBag,
  Home,
  Smile,
  Apple,
  Car,
  Laptop,
  BookOpen,
  Dumbbell,
  Crown,
  Grid,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5 text-amber-500" />,
  Shirt: <Shirt className="w-5 h-5 text-amber-500" />,
  Smartphone: <Smartphone className="w-5 h-5 text-amber-500" />,
  Gem: <Gem className="w-5 h-5 text-amber-500" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-amber-500" />,
  ShoppingBag: <ShoppingBag className="w-5 h-5 text-amber-500" />,
  Home: <Home className="w-5 h-5 text-amber-500" />,
  Smile: <Smile className="w-5 h-5 text-amber-500" />,
  Apple: <Apple className="w-5 h-5 text-amber-500" />,
};

export const CategoryBar: React.FC = () => {
  const { categories, filters, setFilters, language } = useApp();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm uppercase font-bold tracking-widest text-white/60 flex items-center gap-2">
          <Grid className="w-4 h-4 text-amber-500" />
          {getTranslation(language, 'categories')}
        </h3>
        {filters.category !== 'all' && (
          <button
            onClick={() => setFilters(prev => ({ ...prev, category: 'all', subcategory: 'all' }))}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 cursor-pointer uppercase tracking-wider"
          >
            Reset Category
          </button>
        )}
      </div>

      {/* Horizontal Scroll Bar */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar snap-x">
        {/* All Products Option */}
        <button
          onClick={() => setFilters(prev => ({ ...prev, category: 'all', subcategory: 'all' }))}
          className={`shrink-0 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer snap-start ${
            filters.category === 'all'
              ? 'bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-500/20'
              : 'bg-neutral-900 text-white/70 border-white/10 hover:border-amber-500/40 hover:text-white'
          }`}
        >
          <Crown className="w-3.5 h-3.5" />
          <span>All Collection</span>
        </button>

        {categories.map(cat => {
          const isSelected = filters.category.toLowerCase() === cat.id.toLowerCase();
          return (
            <button
              key={cat.id}
              onClick={() => setFilters(prev => ({ ...prev, category: cat.id, subcategory: 'all' }))}
              className={`shrink-0 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer snap-start ${
                isSelected
                  ? 'bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-neutral-900 text-white/70 border-white/10 hover:border-amber-500/40 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                {iconMap[cat.iconName] || <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
              </div>
              <span className="whitespace-nowrap">{cat.name}</span>
              <span className="text-[10px] opacity-70 bg-white/5 px-1.5 py-0.5 rounded-full font-mono">
                {cat.productCount}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

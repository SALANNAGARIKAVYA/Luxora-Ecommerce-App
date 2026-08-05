import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { getTranslation } from '../utils/translations';
import { Sparkles, Flame, TrendingUp, Sparkle, Layers, SlidersHorizontal } from 'lucide-react';

export const ProductGrid: React.FC = () => {
  const { filteredProducts, language, setIsFilterOpen, filters, resetFilters } = useApp();
  const [displayCount, setDisplayCount] = useState(8);

  const flashSaleItems = filteredProducts.filter(p => p.isFlashSale);
  const trendingItems = filteredProducts.filter(p => p.isTrending);
  const newArrivals = filteredProducts.filter(p => p.newArrival);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      {/* Active Filter Pill Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-medium text-white/80 uppercase tracking-wider text-[11px]">
            Showing {filteredProducts.length} Luxury Catalog Items
          </span>
          {filters.category !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold uppercase tracking-widest text-[10px]">
              {filters.category}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-wider text-[11px] flex items-center gap-2 cursor-pointer hover:border-amber-500/50 hover:text-amber-400 transition-all"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500" />
            <span>Filters</span>
          </button>
          {(filters.category !== 'all' || filters.searchQuery !== '') && (
            <button
              onClick={resetFilters}
              className="text-amber-400 hover:text-amber-300 font-bold uppercase tracking-wider text-[11px] cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Flash Sale Featured Section */}
      {flashSaleItems.length > 0 && filters.category === 'all' && filters.searchQuery === '' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-sans font-light tracking-tight text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <span>EXCLUSIVES & <span className="font-serif italic text-amber-400">FLASH RELEASE</span></span>
              </h3>
              <p className="text-xs text-white/40">
                Time-sensitive releases with direct atelier provenance
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flashSaleItems.slice(0, 4).map(product => (
              <ProductCard key={`flash-${product.id}`} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Main Catalog Product Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h3 className="text-xl sm:text-3xl font-sans font-light tracking-tight text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>THE <span className="font-serif italic text-amber-400">LUXURY</span> COLLECTION</span>
            </h3>
            <p className="text-xs text-white/40">
              Precision Swiss horology, bespoke couture, and spatial audio monoliths
            </p>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-4 bg-neutral-900/60 rounded-3xl border border-white/10 space-y-4">
            <Layers className="w-12 h-12 text-white/20 mx-auto" />
            <h4 className="text-base font-semibold text-white">
              No products found matching criteria
            </h4>
            <p className="text-xs text-white/40 max-w-md mx-auto font-light">
              Try adjusting your search criteria or resetting filters to view all luxury collection items.
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-500 cursor-pointer transition-colors shadow-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.slice(0, displayCount).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Load More Action */}
        {displayCount < filteredProducts.length && (
          <div className="text-center pt-8">
            <button
              onClick={() => setDisplayCount(prev => prev + 8)}
              className="bg-white text-black px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-amber-500 hover:text-black transition-colors cursor-pointer shadow-xl"
            >
              Load More Collection ({filteredProducts.length - displayCount} remaining)
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

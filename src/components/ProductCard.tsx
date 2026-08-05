import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/currency';
import { Heart, Star, ShoppingBag, Eye, Sparkles, ShieldCheck, Flame } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart, setSelectedProduct, addRecentlyViewed, currency } = useApp();

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative bg-white dark:bg-neutral-900 rounded-3xl border border-zinc-200/80 dark:border-white/10 p-4 sm:p-5 text-zinc-900 dark:text-white flex flex-col justify-between hover:border-orange-500/50 hover:shadow-xl transition-all duration-300">
      {/* Product Image & Badges Container */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 dark:bg-white/5 mb-4 cursor-pointer">
        <img
          src={product.images[0]}
          alt={product.title}
          referrerPolicy="no-referrer"
          onClick={() => {
            setSelectedProduct(product);
            addRecentlyViewed(product.id);
          }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-orange-600 text-white font-black text-[10px] tracking-wider uppercase shadow">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isFlashSale && (
            <span className="px-2.5 py-1 rounded-full bg-rose-600 text-white font-bold text-[9px] tracking-wider uppercase flex items-center gap-1 shadow">
              <Flame className="w-3 h-3" /> Flash
            </span>
          )}
          {product.newArrival && (
            <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white font-bold text-[9px] tracking-wider uppercase shadow">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={e => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center border border-zinc-200/50 dark:border-white/10 transition-all z-20 cursor-pointer ${
            isWishlisted
              ? 'bg-rose-500 text-white border-rose-400 shadow-lg'
              : 'bg-white/80 dark:bg-black/40 text-zinc-700 dark:text-white/70 hover:text-orange-600'
          }`}
          title="Wishlist item"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button Overlay */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={() => {
              setSelectedProduct(product);
              addRecentlyViewed(product.id);
            }}
            className="w-full py-2 rounded-xl bg-zinc-900/90 dark:bg-black/90 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors cursor-pointer border border-white/10 shadow-lg"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between text-[10px] text-orange-600 dark:text-amber-400 font-extrabold tracking-widest uppercase mb-1">
            <span>{product.brand}</span>
            <span className="text-zinc-400 dark:text-white/30 font-mono text-[9px]">{product.sku}</span>
          </div>

          <h4
            onClick={() => {
              setSelectedProduct(product);
              addRecentlyViewed(product.id);
            }}
            className="text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-100 line-clamp-2 hover:text-orange-600 dark:hover:text-amber-400 transition-colors cursor-pointer leading-snug"
          >
            {product.title}
          </h4>
        </div>

        {/* Rating & Stock */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
            <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-zinc-400 dark:text-white/40 font-normal text-[10px]">({product.reviewCount})</span>
          </div>

          <span className={`text-[10px] font-bold uppercase tracking-wider ${product.inStock ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
            {product.inStock ? `${product.stock} Left` : 'Sold Out'}
          </span>
        </div>

        {/* Pricing & Add To Cart Button */}
        <div className="pt-3 border-t border-zinc-100 dark:border-white/5 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-base sm:text-lg font-mono text-zinc-900 dark:text-amber-400 font-bold">
                {formatPrice(product.price, currency)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-zinc-400 dark:text-white/30 line-through font-mono">
                  {formatPrice(product.originalPrice, currency)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className="w-9 h-9 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shadow"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

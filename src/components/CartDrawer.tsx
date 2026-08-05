import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Gift,
  Tag,
  ArrowRight,
  ShieldCheck,
  Bookmark,
  Check,
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    toggleSaveForLater,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    cartTotals,
    setIsCheckoutOpen,
    language,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [giftWrap, setGiftWrap] = useState(false);

  if (!isCartOpen) return null;

  const activeItems = cart.filter(i => !i.savedForLater);
  const savedItems = cart.filter(i => i.savedForLater);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-[#050505] text-white h-full shadow-2xl border-l border-white/10 flex flex-col justify-between p-6 overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-sans font-light tracking-tight text-white">
              MY CART <span className="font-serif italic text-amber-400">({activeItems.length})</span>
            </h3>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full bg-white/5 text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Active Items List */}
        <div className="flex-1 py-4 space-y-4 overflow-y-auto custom-scrollbar">
          {activeItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-white/20 mx-auto" />
              <p className="text-xs font-light text-white/60">
                Your luxury cart is currently empty
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-500 transition-colors cursor-pointer"
              >
                Discover Collections
              </button>
            </div>
          ) : (
            activeItems.map(item => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-neutral-900 border border-white/5 flex gap-3 text-xs"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />

                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-500 uppercase">{item.product.brand}</span>
                      <h4 className="font-semibold text-white line-clamp-1">{item.product.title}</h4>
                      {item.selectedSize && <span className="text-[10px] text-white/40">Size: {item.selectedSize}</span>}
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/40 hover:text-rose-500 p-1 cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-2 py-0.5">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="text-white/60 hover:text-amber-400 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-white font-mono px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="text-white/60 hover:text-amber-400 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-sm text-amber-400 font-mono">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleSaveForLater(item.id)}
                    className="text-[10px] text-amber-400 hover:underline flex items-center gap-1 pt-1 cursor-pointer"
                  >
                    <Bookmark className="w-3 h-3" /> Save for later
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Save for Later Section */}
          {savedItems.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-2">
              <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider">
                Saved for Later ({savedItems.length})
              </h4>
              {savedItems.map(item => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-neutral-900 border border-white/5 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <img src={item.product.images[0]} alt="saved" referrerPolicy="no-referrer" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <h5 className="font-semibold text-white line-clamp-1">{item.product.title}</h5>
                      <span className="font-bold text-amber-400 font-mono">${item.product.price}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleSaveForLater(item.id)}
                    className="px-3 py-1 rounded-lg bg-amber-500 text-black font-bold text-[10px] cursor-pointer"
                  >
                    Move to Cart
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Coupon Code Input */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-white">
              <span className="flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-500" /> Apply Promo Code
              </span>
              <span className="text-[10px] text-amber-500 font-mono">Try 'VANTAGE15'</span>
            </div>

            {appliedCoupon ? (
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-amber-400">{appliedCoupon.code}</span>
                  <p className="text-[10px] text-white/50">{appliedCoupon.description}</p>
                </div>
                <button onClick={removeCoupon} className="text-rose-500 font-bold hover:underline cursor-pointer">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  placeholder="Coupon code (e.g. VANTAGE15)"
                  className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs cursor-pointer hover:bg-amber-500"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-[11px] text-rose-500 font-medium">{couponError}</p>}
          </div>

          {/* Gift Wrap Toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-900 border border-white/5 text-xs">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-amber-500" />
              <span>Complimentary Luxury Gift Wrapping</span>
            </div>
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={e => setGiftWrap(e.target.checked)}
              className="w-4 h-4 accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Order Breakdown Totals & Checkout Trigger */}
        <div className="pt-4 border-t border-white/10 space-y-3 text-xs">
          <div className="space-y-1.5 text-white/60">
            <div className="flex justify-between">
              <span>{getTranslation(language, 'subtotal')}</span>
              <span className="font-semibold text-white font-mono">${cartTotals.subtotal.toFixed(2)}</span>
            </div>
            {cartTotals.discountAmount > 0 && (
              <div className="flex justify-between text-amber-400 font-medium font-mono">
                <span>{getTranslation(language, 'discount')}</span>
                <span>-${cartTotals.discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>{getTranslation(language, 'tax')} (8%)</span>
              <span className="font-mono">${cartTotals.taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>{getTranslation(language, 'shipping')}</span>
              <span className="text-emerald-400 font-semibold">
                {cartTotals.shippingAmount === 0 ? 'FREE Express' : `$${cartTotals.shippingAmount.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
              <span>{getTranslation(language, 'total')}</span>
              <span className="text-amber-400 font-mono">${cartTotals.grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={() => {
              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            disabled={activeItems.length === 0}
            className="w-full py-4 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-[0.2em] hover:bg-amber-500 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shadow-xl"
          >
            <span>{getTranslation(language, 'checkout')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

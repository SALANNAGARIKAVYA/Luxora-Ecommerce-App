import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import { formatPrice } from '../utils/currency';
import {
  Search,
  Mic,
  QrCode,
  Sparkles,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Moon,
  Sun,
  Globe,
  Smartphone,
  Monitor,
  ShieldCheck,
  Bell,
  SlidersHorizontal,
  Truck,
  MapPin,
  IndianRupee,
  Layers,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    theme,
    toggleTheme,
    currency,
    toggleCurrency,
    language,
    setLanguage,
    deviceMode,
    setDeviceMode,
    cart,
    wishlist,
    user,
    toggleUserRole,
    setIsSearchOpen,
    setIsFilterOpen,
    setIsCartOpen,
    setIsProfileOpen,
    setIsAiConciergeOpen,
    setIsAdminPanelOpen,
    orders,
    setActiveOrderToTrack,
    setIsOrderLifecycleOpen,
    setIsIndianGuideOpen,
    notifications,
  } = useApp();

  const cartCount = cart.filter(item => !item.savedForLater).reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = cart.reduce((acc, i) => (i.savedForLater ? acc : acc + i.product.price * i.quantity), 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#050505]/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/10 transition-colors duration-300 shadow-sm">
      {/* Top Banner Bar - Indian Marketplace Style */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white text-xs py-1.5 px-4 sm:px-6 font-medium tracking-wide flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base leading-none">🇮🇳</span>
          <span className="font-bold">India Marketplace:</span>
          <span className="hidden sm:inline opacity-90">Free Express Delivery via Delhivery on Orders above ₹999</span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <button
            onClick={() => setIsIndianGuideOpen(true)}
            className="bg-white/20 hover:bg-white/30 text-white font-bold px-2.5 py-0.5 rounded-full transition-all cursor-pointer flex items-center gap-1 border border-white/20"
          >
            <Layers className="w-3 h-3 text-amber-200" />
            <span>How Real-World India App Works</span>
          </button>
          <button
            onClick={() => setIsOrderLifecycleOpen(true)}
            className="hidden md:flex items-center gap-1 hover:underline cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Logistics & GST Guide</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand Logo & Location */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <button
            onClick={() => setIsAdminPanelOpen(false)}
            className="text-left group cursor-pointer flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-zinc-900 dark:text-white font-serif flex items-center gap-1.5">
                VANTAGE
                <span className="text-[10px] not-italic font-sans font-black tracking-widest px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                  INDIA
                </span>
              </h1>
            </div>
          </button>

          {/* Delivery Pin Code Badge */}
          <button
            onClick={() => setIsIndianGuideOpen(true)}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-orange-500 transition-all cursor-pointer"
            title="Deliver to Pincode"
          >
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            <span>Deliver to: <strong>500081 (Hyderabad)</strong></span>
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-2">
          <div className="relative w-full group">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full pl-10 pr-20 py-2 text-xs sm:text-sm rounded-xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-left hover:border-orange-500/50 transition-all duration-300 flex items-center justify-between shadow-inner"
            >
              <span className="truncate">Search sarees, smartphones, luxury watches...</span>
              <div className="flex items-center gap-1.5 pr-1">
                <span className="px-1.5 py-0.5 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[10px] font-bold flex items-center gap-1 border border-orange-500/20">
                  <Sparkles className="w-3 h-3" /> AI
                </span>
                <Mic className="w-3.5 h-3.5 text-zinc-400 hover:text-orange-500" />
              </div>
            </button>
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Action Controls & User Options */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Currency Toggle (INR vs USD) */}
          <button
            onClick={toggleCurrency}
            title="Switch Currency Display (₹ INR / $ USD)"
            className="px-2.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-orange-500 transition-all cursor-pointer text-xs font-bold flex items-center gap-1"
          >
            <IndianRupee className="w-3.5 h-3.5 text-orange-500" />
            <span>{currency}</span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            title="Switch Visual Theme (Light / Dark Mode)"
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-orange-500 hover:border-orange-500/50 transition-all cursor-pointer flex items-center justify-center"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-zinc-700" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
          </button>

          {/* User Role Switcher */}
          <button
            onClick={() => {
              toggleUserRole();
              setIsAdminPanelOpen(user.role !== 'admin');
            }}
            className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center gap-1.5 ${
              user.role === 'admin'
                ? 'bg-orange-600 text-white border-orange-500 shadow-md'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-orange-500'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{user.role === 'admin' ? 'Seller' : 'Buyer'}</span>
          </button>

          {/* Track Order Button */}
          <button
            onClick={() => {
              if (orders.length > 0) {
                setActiveOrderToTrack(orders[0]);
              } else {
                setIsProfileOpen(true);
              }
            }}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-orange-500 transition-all cursor-pointer relative hidden sm:flex items-center gap-1.5 text-xs font-semibold"
            title="Track Order via Delhivery"
          >
            <Truck className="w-4 h-4 text-orange-500" />
            <span className="hidden xl:inline text-[11px] font-bold uppercase">Orders</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-md shadow-orange-500/20"
            title="Shopping Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-white text-orange-600 text-[10px] font-black flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-mono">{formatPrice(cartSubtotal, currency)}</span>
          </button>

          {/* User Profile Trigger */}
          <button
            onClick={() => setIsProfileOpen(true)}
            className="p-0.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-orange-500 transition-all cursor-pointer overflow-hidden"
          >
            <img src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-lg object-cover" />
          </button>
        </div>
      </div>

      {/* Mobile Search Input Row */}
      <div className="px-4 pb-3 md:hidden">
        <button
          onClick={() => setIsSearchOpen(true)}
          className="w-full pl-9 pr-12 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 text-left text-xs flex items-center justify-between"
        >
          <span className="truncate">Search sarees, smartphones, luxury watches...</span>
          <Mic className="w-3.5 h-3.5 text-zinc-400" />
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none" />
        </button>
      </div>
    </header>
  );
};


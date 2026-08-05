import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import { Home, LayoutGrid, Sparkles, ShoppingBag, User } from 'lucide-react';

export const MobileNavigation: React.FC = () => {
  const {
    language,
    cart,
    activeMobileTab,
    setActiveMobileTab,
    setIsCartOpen,
    setIsProfileOpen,
    setIsAiConciergeOpen,
  } = useApp();

  const cartCount = cart.filter(item => !item.savedForLater).reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-200/60 dark:border-zinc-800/60 py-2 px-4 flex items-center justify-around shadow-2xl md:hidden">
      {/* Home Tab */}
      <button
        onClick={() => setActiveMobileTab('home')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          activeMobileTab === 'home' ? 'text-amber-500 font-bold' : 'text-zinc-500 dark:text-zinc-400'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px]">{getTranslation(language, 'home')}</span>
      </button>

      {/* Categories Tab */}
      <button
        onClick={() => setActiveMobileTab('categories')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          activeMobileTab === 'categories' ? 'text-amber-500 font-bold' : 'text-zinc-500 dark:text-zinc-400'
        }`}
      >
        <LayoutGrid className="w-5 h-5" />
        <span className="text-[10px]">{getTranslation(language, 'categories')}</span>
      </button>

      {/* AI Assistant Center Fab Button */}
      <button
        onClick={() => {
          setActiveMobileTab('ai');
          setIsAiConciergeOpen(true);
        }}
        className="flex flex-col items-center -mt-5"
      >
        <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 text-zinc-950 flex items-center justify-center shadow-lg shadow-amber-500/30 ring-4 ring-white dark:ring-zinc-950 transform active:scale-95 transition-transform">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
        <span className="text-[10px] font-semibold text-amber-500 mt-0.5">{getTranslation(language, 'aiStylist')}</span>
      </button>

      {/* Cart Tab */}
      <button
        onClick={() => {
          setActiveMobileTab('cart');
          setIsCartOpen(true);
        }}
        className={`flex flex-col items-center gap-1 relative transition-colors ${
          activeMobileTab === 'cart' ? 'text-amber-500 font-bold' : 'text-zinc-500 dark:text-zinc-400'
        }`}
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-amber-500 text-zinc-950 text-[9px] font-extrabold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px]">{getTranslation(language, 'cart')}</span>
      </button>

      {/* Account Profile Tab */}
      <button
        onClick={() => {
          setActiveMobileTab('profile');
          setIsProfileOpen(true);
        }}
        className={`flex flex-col items-center gap-1 transition-colors ${
          activeMobileTab === 'profile' ? 'text-amber-500 font-bold' : 'text-zinc-500 dark:text-zinc-400'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px]">{getTranslation(language, 'profile')}</span>
      </button>
    </div>
  );
};

import React from 'react';
import { AppProvider } from './context/AppContext';
import { DeviceFrame } from './components/DeviceFrame';
import { Header } from './components/Header';
import { BannerSlider } from './components/BannerSlider';
import { CategoryBar } from './components/CategoryBar';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { FilterDrawer } from './components/FilterDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { UserProfileModal } from './components/UserProfileModal';
import { AiConciergeModal } from './components/AiConciergeModal';
import { AdminDashboard } from './components/AdminDashboard';
import { OrderLifecycleModal } from './components/OrderLifecycleModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { IndianEcommerceGuideModal } from './components/IndianEcommerceGuideModal';
import { Toast } from './components/Toast';
import { MobileNavigation } from './components/MobileNavigation';
import { Footer } from './components/Footer';
import { useApp } from './context/AppContext';

const AppContent: React.FC = () => {
  const { isIndianGuideOpen, setIsIndianGuideOpen } = useApp();

  return (
    <DeviceFrame>
      <div className="min-h-screen bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-[#F5F5F5] flex flex-col font-sans selection:bg-amber-500 selection:text-black transition-colors duration-300">
        {/* Global Navigation Header */}
        <Header />

        {/* Main Content Area */}
        <main className="flex-1 pb-16 md:pb-0">
          {/* Animated Hero Promotional Banner Slider */}
          <BannerSlider />

          {/* Luxury Categories Bar */}
          <CategoryBar />

          {/* Catalog Products Section */}
          <ProductGrid />
        </main>

        {/* Luxury Footer */}
        <Footer />

        {/* Mobile Viewport Bottom Tab Bar */}
        <MobileNavigation />

        {/* Modals and Drawers */}
        <ProductDetailModal />
        <SearchModal />
        <FilterDrawer />
        <CartDrawer />
        <CheckoutModal />
        <UserProfileModal />
        <AiConciergeModal />
        <AdminDashboard />
        <OrderLifecycleModal />
        <OrderTrackingModal />
        <IndianEcommerceGuideModal
          isOpen={isIndianGuideOpen}
          onClose={() => setIsIndianGuideOpen(false)}
        />

        {/* Global Toast Notification Container */}
        <Toast />
      </div>
    </DeviceFrame>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

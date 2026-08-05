import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Product,
  Category,
  CartItem,
  Order,
  User,
  Coupon,
  FilterOptions,
  Language,
  DeviceMode,
  DeviceModel,
  NotificationItem,
  WishlistCollection,
  Review,
} from '../types';
import { mockProducts, mockCategories, mockCoupons, mockUser, mockOrders, mockReviews } from '../data/mockData';

interface AppContextType {
  // Theme & Language & Device & Currency
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  currency: 'INR' | 'USD';
  setCurrency: (currency: 'INR' | 'USD') => void;
  toggleCurrency: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  deviceMode: DeviceMode;
  setDeviceMode: (mode: DeviceMode) => void;
  deviceModel: DeviceModel;
  setDeviceModel: (model: DeviceModel) => void;

  // Catalog Data
  products: Product[];
  categories: Category[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  // Filters & Search
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  resetFilters: () => void;
  filteredProducts: Product[];

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, selectedSize?: string, selectedColor?: { name: string; hex: string }, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  toggleSaveForLater: (cartItemId: string) => void;
  clearCart: () => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  cartTotals: {
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    shippingAmount: number;
    grandTotal: number;
  };

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  wishlistCollections: WishlistCollection[];
  createWishlistCollection: (name: string) => void;

  // Recently Viewed
  recentlyViewed: string[]; // product IDs
  addRecentlyViewed: (productId: string) => void;

  // User & Auth & Wallet
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  toggleUserRole: () => void;
  addAddress: (address: any) => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => Order;
  cancelOrder: (orderId: string) => void;
  activeOrderToTrack: Order | null;
  setActiveOrderToTrack: (order: Order | null) => void;

  // Reviews
  reviews: Review[];
  addReview: (review: Partial<Review>) => void;
  likeReview: (reviewId: string) => void;

  // Modals & Navigation Drawers
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  isAiConciergeOpen: boolean;
  setIsAiConciergeOpen: (open: boolean) => void;
  isAdminPanelOpen: boolean;
  setIsAdminPanelOpen: (open: boolean) => void;
  isOrderLifecycleOpen: boolean;
  setIsOrderLifecycleOpen: (open: boolean) => void;
  isIndianGuideOpen: boolean;
  setIsIndianGuideOpen: (open: boolean) => void;
  activeMobileTab: 'home' | 'categories' | 'ai' | 'cart' | 'profile';
  setActiveMobileTab: (tab: 'home' | 'categories' | 'ai' | 'cart' | 'profile') => void;

  // Toasts
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
}

const defaultFilters: FilterOptions = {
  category: 'all',
  subcategory: 'all',
  searchQuery: '',
  minPrice: 0,
  maxPrice: 3000,
  selectedBrands: [],
  minRating: 0,
  minDiscount: 0,
  sizes: [],
  colors: [],
  gender: 'all',
  inStockOnly: false,
  sortBy: 'popularity',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [language, setLanguage] = useState<Language>('en');
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('responsive');
  const [deviceModel, setDeviceModel] = useState<DeviceModel>('iphone16pro');

  const toggleCurrency = () => {
    setCurrency(prev => (prev === 'INR' ? 'USD' : 'INR'));
  };

  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [categories] = useState<Category[]>(mockCategories);
  const [filters, setFilters] = useState<FilterOptions>(defaultFilters);

  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'ci-init-1',
      product: mockProducts[0],
      quantity: 1,
      selectedSize: '42mm Case',
      selectedColor: { name: 'Onyx Black', hex: '#121212' },
    },
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const [wishlist, setWishlist] = useState<string[]>(['prod-102', 'prod-104']);
  const [wishlistCollections, setWishlistCollections] = useState<WishlistCollection[]>([
    { id: 'col-1', name: 'Wedding Luxury Outfits', productIds: ['prod-102'], createdAt: '2026-07-20' },
  ]);

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['prod-101', 'prod-103']);
  const [user, setUser] = useState<User>(mockUser);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [reviews, setReviews] = useState<Review[]>(mockReviews);

  // Active UI States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAiConciergeOpen, setIsAiConciergeOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isOrderLifecycleOpen, setIsOrderLifecycleOpen] = useState(false);
  const [isIndianGuideOpen, setIsIndianGuideOpen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<'home' | 'categories' | 'ai' | 'cart' | 'profile'>('home');
  const [activeOrderToTrack, setActiveOrderToTrack] = useState<Order | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'Flash Sale Live!',
      message: 'Exclusive 37% OFF on Aura Horology Italian Leather Chronographs.',
      type: 'offer',
      date: '10 mins ago',
      read: false,
    },
    {
      id: 'notif-2',
      title: 'Order Shipped #ORD-98214',
      message: 'Your item is in transit via FedEx Express.',
      type: 'order',
      date: '2 hours ago',
      read: false,
    },
  ]);

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Sync theme to root element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Catalog CRUD
  const addProduct = (p: Product) => {
    setProducts(prev => [p, ...prev]);
    showToast(`Added new product: ${p.title}`);
  };

  const updateProduct = (p: Product) => {
    setProducts(prev => prev.map(item => (item.id === p.id ? p : item)));
    showToast(`Updated product: ${p.title}`);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product deleted');
  };

  // Filter Computation
  const resetFilters = () => setFilters(defaultFilters);

  const filteredProducts = products.filter(p => {
    const q = filters.searchQuery.trim().toLowerCase();
    
    // Search query matching
    if (q !== '') {
      const match =
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
        (p.sku && p.sku.toLowerCase().includes(q)) ||
        (p.seller && p.seller.toLowerCase().includes(q)) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        (p.colors && p.colors.some(c => c.name.toLowerCase().includes(q)));

      if (!match) return false;

      // If user typed an explicit search query, ignore restrictive category filter unless it matches
      if (filters.category !== 'all') {
        const catMatch = p.category.toLowerCase() === filters.category.toLowerCase();
        // If the item doesn't match the selected category but matches the search query, keep it!
      }
    } else {
      // Category filter when search query is empty
      if (filters.category !== 'all' && p.category.toLowerCase() !== filters.category.toLowerCase()) {
        return false;
      }
    }

    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
    if (filters.selectedBrands.length > 0 && !filters.selectedBrands.includes(p.brand)) return false;
    if (p.rating < filters.minRating) return false;
    if (p.discountPercent < filters.minDiscount) return false;
    if (filters.inStockOnly && !p.inStock) return false;
    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-low') return a.price - b.price;
    if (filters.sortBy === 'price-high') return b.price - a.price;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'newest') return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
    return b.reviewCount - a.reviewCount;
  });

  // Cart operations
  const addToCart = (product: Product, selectedSize?: string, selectedColor?: { name: string; hex: string }, quantity = 1) => {
    const sizeToUse = selectedSize || (product.sizes ? product.sizes[0] : undefined);
    const colorToUse = selectedColor || (product.colors ? product.colors[0] : undefined);

    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === sizeToUse && item.selectedColor?.name === colorToUse?.name
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: `ci-${Date.now()}-${Math.random()}`,
            product,
            selectedSize: sizeToUse,
            selectedColor: colorToUse,
            quantity,
            savedForLater: false,
          },
        ];
      }
    });
    showToast(`Added "${product.title}" to Cart`);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast('Item removed from cart');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => (item.id === cartItemId ? { ...item, quantity } : item)));
  };

  const toggleSaveForLater = (cartItemId: string) => {
    setCart(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, savedForLater: !item.savedForLater } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const found = mockCoupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) {
      return { success: false, message: 'Invalid coupon code' };
    }
    const subtotal = cart.reduce((acc, item) => (item.savedForLater ? acc : acc + item.product.price * item.quantity), 0);
    if (subtotal < found.minOrderValue) {
      return { success: false, message: `Minimum order value for ${found.code} is $${found.minOrderValue}` };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  };

  // Compute Cart Totals
  const activeCartItems = cart.filter(item => !item.savedForLater);
  const subtotal = activeCartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.min((subtotal * appliedCoupon.discountValue) / 100, appliedCoupon.maxDiscount);
    } else {
      discountAmount = Math.min(appliedCoupon.discountValue, subtotal);
    }
  }

  const taxAmount = Math.round((subtotal - discountAmount) * 0.08 * 100) / 100;
  const shippingAmount = subtotal > 150 || activeCartItems.length === 0 ? 0 : 15.0;
  const grandTotal = Math.max(0, subtotal - discountAmount + taxAmount + shippingAmount);

  const cartTotals = {
    subtotal,
    discountAmount,
    taxAmount,
    shippingAmount,
    grandTotal,
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to Wishlist');
        return [...prev, productId];
      }
    });
  };

  const createWishlistCollection = (name: string) => {
    const newCol: WishlistCollection = {
      id: `col-${Date.now()}`,
      name,
      productIds: [],
      createdAt: new Date().toISOString().split('T')[0],
    };
    setWishlistCollections(prev => [...prev, newCol]);
    showToast(`Created collection "${name}"`);
  };

  // Recently Viewed
  const addRecentlyViewed = (productId: string) => {
    setRecentlyViewed(prev => [productId, ...prev.filter(id => id !== productId)].slice(0, 10));
  };

  // User & Role Switch
  const toggleUserRole = () => {
    setUser(prev => {
      const nextRole = prev.role === 'customer' ? 'admin' : 'customer';
      showToast(`Switched mode to ${nextRole.toUpperCase()}`);
      return { ...prev, role: nextRole };
    });
  };

  const addAddress = (addr: any) => {
    setUser(prev => ({
      ...prev,
      addresses: [...prev.addresses, { ...addr, id: `addr-${Date.now()}` }],
    }));
    showToast('New delivery address saved');
  };

  // Orders
  const createOrder = (orderData: Partial<Order>): Order => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      items: activeCartItems,
      totalAmount: cartTotals.grandTotal,
      discountAmount: cartTotals.discountAmount,
      taxAmount: cartTotals.taxAmount,
      shippingAmount: cartTotals.shippingAmount,
      status: 'Placed',
      deliveryAddress: orderData.deliveryAddress || user.addresses[0],
      paymentMethod: orderData.paymentMethod || 'UPI',
      trackingId: `TRK-AURA-${Math.floor(100000 + Math.random() * 900000)}`,
      estimatedDeliveryDate: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString().split('T')[0],
      deliverySlot: orderData.deliverySlot || 'Standard Express (2-3 Days)',
      timeline: [
        { status: 'Placed', date: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`, completed: true, description: 'Order confirmed' },
        { status: 'Packed', date: 'Expected Tomorrow', completed: false, description: 'Order being packed' },
        { status: 'Shipped', date: 'In 2 Days', completed: false, description: 'Handover to logistics partner' },
        { status: 'Delivered', date: 'In 3 Days', completed: false, description: 'Final delivery' },
      ],
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status: 'Cancelled' } : o))
    );
    showToast(`Order #${orderId} has been cancelled`);
  };

  // Reviews
  const addReview = (rev: Partial<Review>) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId: rev.productId || '',
      userName: user.name,
      userAvatar: user.avatarUrl,
      rating: rev.rating || 5,
      date: new Date().toISOString().split('T')[0],
      comment: rev.comment || '',
      images: rev.images || [],
      verifiedPurchase: true,
      likes: 0,
      reports: 0,
    };
    setReviews(prev => [newRev, ...prev]);
    showToast('Thank you for your product review!');
  };

  const likeReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => (r.id === reviewId ? { ...r, likes: r.likes + 1 } : r)));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        currency,
        setCurrency,
        toggleCurrency,
        language,
        setLanguage,
        deviceMode,
        setDeviceMode,
        deviceModel,
        setDeviceModel,
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        filters,
        setFilters,
        resetFilters,
        filteredProducts,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleSaveForLater,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        cartTotals,
        wishlist,
        toggleWishlist,
        wishlistCollections,
        createWishlistCollection,
        recentlyViewed,
        addRecentlyViewed,
        user,
        setUser,
        toggleUserRole,
        addAddress,
        orders,
        createOrder,
        cancelOrder,
        activeOrderToTrack,
        setActiveOrderToTrack,
        reviews,
        addReview,
        likeReview,
        selectedProduct,
        setSelectedProduct,
        isSearchOpen,
        setIsSearchOpen,
        isFilterOpen,
        setIsFilterOpen,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isProfileOpen,
        setIsProfileOpen,
        isAiConciergeOpen,
        setIsAiConciergeOpen,
        isAdminPanelOpen,
        setIsAdminPanelOpen,
        isOrderLifecycleOpen,
        setIsOrderLifecycleOpen,
        isIndianGuideOpen,
        setIsIndianGuideOpen,
        activeMobileTab,
        setActiveMobileTab,
        toastMessage,
        showToast,
        notifications,
        markNotificationRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export type Language = 'en' | 'te' | 'hi';

export type DeviceMode = 'mobile' | 'responsive';
export type DeviceModel = 'iphone16pro' | 'samsungs24' | 'pixel9' | 'ipadpro';

export interface Category {
  id: string;
  name: string;
  iconName: string;
  image: string;
  productCount: number;
  subcategories?: string[];
  bannerUrl?: string;
  featured?: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  threeSixtyImages?: string[];
  videoUrl?: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  flashSaleEndsAt?: string;
  newArrival?: boolean;
  sku: string;
  description: string;
  specifications: ProductSpecification[];
  tags: string[];
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  inStock: boolean;
  seller: string;
  warranty: string;
  returnPolicy: string;
  faqs?: { question: string; answer: string }[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  images?: string[];
  verifiedPurchase: boolean;
  likes: number;
  reports: number;
}

export interface CartItem {
  id: string; // unique cart entry id
  product: Product;
  selectedSize?: string;
  selectedColor?: { name: string; hex: string };
  quantity: number;
  savedForLater?: boolean;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault: boolean;
  type: 'Home' | 'Work' | 'Other';
}

export type OrderStatus = 'Placed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Returned';

export interface OrderTimelineStep {
  status: OrderStatus;
  date: string;
  completed: boolean;
  description: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  taxAmount: number;
  shippingAmount: number;
  status: OrderStatus;
  deliveryAddress: Address;
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash On Delivery' | 'Wallet' | 'Stripe' | 'PayPal';
  trackingId: string;
  estimatedDeliveryDate: string;
  deliverySlot: string;
  invoiceUrl?: string;
  timeline: OrderTimelineStep[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  avatarUrl: string;
  walletBalance: number;
  loyaltyPoints: number;
  addresses: Address[];
  referralCode: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount: number;
  expiresAt: string;
  description: string;
  applicableCategory?: string;
}

export interface WalletTransaction {
  id: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  orderId?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'offer' | 'order' | 'price_drop' | 'wishlist' | 'system';
  date: string;
  read: boolean;
  targetUrl?: string;
}

export interface FilterOptions {
  category: string;
  subcategory: string;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  selectedBrands: string[];
  minRating: number;
  minDiscount: number;
  sizes: string[];
  colors: string[];
  gender: string;
  inStockOnly: boolean;
  sortBy: 'popularity' | 'newest' | 'price-low' | 'price-high' | 'rating';
}

export interface WishlistCollection {
  id: string;
  name: string;
  productIds: string[];
  createdAt: string;
}

export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  monthlyRevenue: { month: string; revenue: number; orders: number }[];
  categorySales: { category: string; sales: number; percentage: number }[];
  topProducts: { name: string; sales: number; revenue: number; stock: number }[];
}

export interface DatabaseTableColumn {
  name: string;
  type: string;
  key?: 'PK' | 'FK' | 'UK';
  nullable: boolean;
  description: string;
}

export interface DatabaseTable {
  name: string;
  description: string;
  columns: DatabaseTableColumn[];
}

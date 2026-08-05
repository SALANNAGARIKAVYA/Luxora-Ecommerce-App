import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  Plus,
  Trash2,
  Edit,
  Database,
  TrendingUp,
  ShieldAlert,
  X,
  Sparkles,
} from 'lucide-react';

const salesData = [
  { month: 'Jan', revenue: 42000, orders: 320 },
  { month: 'Feb', revenue: 58000, orders: 410 },
  { month: 'Mar', revenue: 65000, orders: 530 },
  { month: 'Apr', revenue: 81000, orders: 620 },
  { month: 'May', revenue: 95000, orders: 780 },
  { month: 'Jun', revenue: 141900, orders: 990 },
];

const categoryPieData = [
  { name: 'Jewellery & Watches', value: 35 },
  { name: 'Women Fashion', value: 25 },
  { name: 'Electronics & Tech', value: 20 },
  { name: 'Accessories', value: 20 },
];

const COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899'];

export const AdminDashboard: React.FC = () => {
  const { isAdminPanelOpen, setIsAdminPanelOpen, products, addProduct, deleteProduct, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'schema'>('analytics');
  const [dbSchema, setDbSchema] = useState<any>(null);

  // New Product Modal Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState(299);
  const [category, setCategory] = useState('jewellery');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80');

  useEffect(() => {
    fetch('/api/admin/schema')
      .then(res => res.json())
      .then(data => setDbSchema(data))
      .catch(() => {});
  }, []);

  if (!isAdminPanelOpen) return null;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !brand) return;

    const newProd: Product = {
      id: `aur-${Date.now()}`,
      sku: `SKU-${Math.floor(Math.random() * 90000 + 10000)}`,
      title,
      brand,
      seller: 'Aura Flagship Boutique',
      price: Number(price),
      originalPrice: Number(price) * 1.2,
      discountPercent: 15,
      category,
      subcategory: 'Luxury',
      images: [image],
      description: 'Handcrafted premium luxury item added via Admin Console.',
      specifications: [{ label: 'Material', value: '18K Gold / Italian Leather' }],
      rating: 4.9,
      reviewCount: 1,
      inStock: true,
      stock: 25,
      tags: ['Luxury', 'New'],
      warranty: '2 Year Global Warranty',
      returnPolicy: '30 Days Returns',
    };

    addProduct(newProd);
    setShowAddModal(false);
    setTitle('');
    setBrand('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-6xl bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="p-6 bg-zinc-900 text-white flex items-center justify-between border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-zinc-950 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold">Enterprise Admin Command Center</h3>
              <p className="text-xs text-zinc-400 font-mono">Real-time Analytics, Catalog & DB Schema Controls</p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminPanelOpen(false)}
            className="p-2 rounded-full bg-zinc-800 text-zinc-300 hover:text-amber-400 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 p-2 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'analytics' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-500'
            }`}
          >
            Executive Analytics
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'products' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-500'
            }`}
          >
            Catalog Inventory ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1 ${
              activeTab === 'schema' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-500'
            }`}
          >
            <Database className="w-3.5 h-3.5" /> MySQL / DB Architecture
          </button>
        </div>

        {/* Scroll Content Body */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar space-y-6">
          {/* TAB 1: EXECUTIVE ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <div className="flex justify-between text-zinc-500 text-xs font-semibold uppercase">
                    <span>Total Revenue</span>
                    <DollarSign className="w-4 h-4 text-emerald-500" />
                  </div>
                  <h4 className="text-2xl font-bold font-sans text-zinc-900 dark:text-white">$482,900</h4>
                  <span className="text-[10px] text-emerald-500 font-bold">+28.4% from last month</span>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <div className="flex justify-between text-zinc-500 text-xs font-semibold uppercase">
                    <span>Active Orders</span>
                    <ShoppingBag className="w-4 h-4 text-amber-500" />
                  </div>
                  <h4 className="text-2xl font-bold font-sans text-zinc-900 dark:text-white">1,420</h4>
                  <span className="text-[10px] text-amber-500 font-bold">142 pending dispatch</span>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <div className="flex justify-between text-zinc-500 text-xs font-semibold uppercase">
                    <span>Registered Users</span>
                    <Users className="w-4 h-4 text-blue-500" />
                  </div>
                  <h4 className="text-2xl font-bold font-sans text-zinc-900 dark:text-white">8,940</h4>
                  <span className="text-[10px] text-blue-500 font-bold">320 VIP Elite Tier</span>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <div className="flex justify-between text-zinc-500 text-xs font-semibold uppercase">
                    <span>Stock Units</span>
                    <Package className="w-4 h-4 text-purple-500" />
                  </div>
                  <h4 className="text-2xl font-bold font-sans text-zinc-900 dark:text-white">12,450</h4>
                  <span className="text-[10px] text-purple-500 font-bold">Optimal Warehousing</span>
                </div>
              </div>

              {/* Recharts Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                    Monthly Revenue Growth ($)
                  </h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={salesData}>
                        <XAxis dataKey="month" stroke="#888888" fontSize={11} />
                        <YAxis stroke="#888888" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                    Revenue Distribution by Category
                  </h4>
                  <div className="h-64 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={categoryPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                          {categoryPieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INVENTORY & PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                  Live Catalog Products ({products.length})
                </h4>

                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md hover:bg-amber-400"
                >
                  <Plus className="w-4 h-4" /> Add New Item
                </button>
              </div>

              {/* Add Product Modal Form */}
              {showAddModal && (
                <form onSubmit={handleCreateProduct} className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-amber-500/30 space-y-3 text-xs">
                  <h5 className="font-bold text-zinc-900 dark:text-white">Add New Luxury Item to Inventory</h5>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      placeholder="Product Title"
                      className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none"
                    />
                    <input
                      type="text"
                      value={brand}
                      onChange={e => setBrand(e.target.value)}
                      placeholder="Brand Name (e.g. Gucci)"
                      className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none"
                    />
                    <input
                      type="number"
                      value={price}
                      onChange={e => setPrice(Number(e.target.value))}
                      placeholder="Price ($)"
                      className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none"
                    />
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none"
                    >
                      <option value="jewellery">Jewellery & Watches</option>
                      <option value="women-fashion">Women Fashion</option>
                      <option value="men-fashion">Men Fashion</option>
                      <option value="electronics">Electronics & Tech</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setShowAddModal(false)} className="px-3 py-1.5 text-zinc-500">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-amber-500 text-zinc-950 font-bold rounded-xl cursor-pointer">
                      Save to Inventory
                    </button>
                  </div>
                </form>
              )}

              {/* Product Table */}
              <div className="overflow-x-auto border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-100 dark:bg-zinc-900 text-zinc-500 font-semibold border-b border-zinc-200 dark:border-zinc-800 uppercase">
                    <tr>
                      <th className="p-3">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/40">
                        <td className="p-3 flex items-center gap-3">
                          <img src={p.images[0]} alt="p" className="w-9 h-9 rounded-lg object-cover" />
                          <div>
                            <span className="font-bold text-amber-500 text-[10px] uppercase block">{p.brand}</span>
                            <span className="font-semibold text-zinc-900 dark:text-white line-clamp-1">{p.title}</span>
                          </div>
                        </td>
                        <td className="p-3 capitalize">{p.category}</td>
                        <td className="p-3 font-bold font-sans">${p.price}</td>
                        <td className="p-3">{p.stock} units</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: MYSQL DATABASE SCHEMA INSPECTOR */}
          {activeTab === 'schema' && (
            <div className="space-y-4 text-xs font-mono">
              <h4 className="text-sm font-sans font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Enterprise Database Schema Architecture
              </h4>
              <p className="text-zinc-500 font-sans">
                Below is the relational MySQL / PostgreSQL table blueprint designed for full enterprise deployment.
              </p>

              <div className="p-4 rounded-2xl bg-zinc-900 text-amber-400 border border-zinc-800 overflow-x-auto space-y-4">
                <pre className="text-[11px] leading-relaxed">
                  {JSON.stringify(dbSchema || 'Loading database tables...', null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

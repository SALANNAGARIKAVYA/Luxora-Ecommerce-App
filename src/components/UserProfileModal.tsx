import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { formatPrice } from '../utils/currency';
import {
  X,
  User,
  Package,
  Heart,
  MapPin,
  Wallet,
  Tag,
  Settings,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Share2,
  Copy,
  ChevronRight,
  Globe,
  Moon,
  Sun,
  Crown,
  Building2,
  Send,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  RefreshCw,
} from 'lucide-react';

export const UserProfileModal: React.FC = () => {
  const {
    isProfileOpen,
    setIsProfileOpen,
    user,
    setUser,
    orders,
    wishlist,
    products,
    cancelOrder,
    setActiveOrderToTrack,
    language,
    setLanguage,
    theme,
    toggleTheme,
    toggleUserRole,
    currency,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses' | 'wallet' | 'settings'>('orders');
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [payoutMethod, setPayoutMethod] = useState<'upi' | 'bank'>('upi');
  const [upiId, setUpiId] = useState('kavya@ybl');
  const [accountNumber, setAccountNumber] = useState('918237465012');
  const [ifscCode, setIfscCode] = useState('HDFC0001234');
  const [accountHolder, setAccountHolder] = useState('Kavya S');
  const [withdrawAmount, setWithdrawAmount] = useState<number>(user.walletBalance);
  const [isProcessingPayout, setIsProcessingPayout] = useState(false);
  const [payoutSuccess, setPayoutSuccess] = useState<any>(null);
  const [transactions, setTransactions] = useState([
    { id: 'TXN-901', type: 'Credit', desc: 'Welcome Bonus & Promo Cashback', date: '2026-08-01', amount: 150 },
    { id: 'TXN-882', type: 'Credit', desc: 'Order Return Refund #ORD-1092', date: '2026-07-28', amount: 300 },
  ]);

  if (!isProfileOpen) return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  const handleCopyReferral = () => {
    navigator.clipboard?.writeText(`https://auraluxe.com/invite/${user.referralCode}`);
    showToast('Referral link copied! Earn 500 Loyalty Points when friends sign up.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Profile Banner & Header */}
        <div className="relative p-6 bg-gradient-to-r from-zinc-900 via-amber-950 to-zinc-900 text-white flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800">
          <button
            onClick={() => setIsProfileOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800/80 text-zinc-300 hover:text-amber-400 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-lg" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-serif font-bold text-white">{user.name}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider border border-amber-500/30 flex items-center gap-1">
                  <Crown className="w-3 h-3 text-amber-400" /> VIP Elite
                </span>
              </div>
              <p className="text-xs text-zinc-400">{user.email} • {user.phone}</p>
              <p className="text-[11px] text-amber-400 font-mono mt-1">Loyalty Points: {user.loyaltyPoints} pts</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-zinc-950/60 p-3 rounded-2xl border border-zinc-800 text-center">
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Wallet Balance</span>
              <span className="text-lg font-bold text-amber-400 font-mono">{formatPrice(user.walletBalance, currency)}</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex items-center gap-2 p-2 bg-zinc-100 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto text-xs font-semibold custom-scrollbar">
          {[
            { id: 'orders', label: 'My Orders', icon: Package },
            { id: 'wishlist', label: `Wishlist (${wishlist.length})`, icon: Heart },
            { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
            { id: 'wallet', label: 'Wallet & Rewards', icon: Wallet },
            { id: 'settings', label: 'Preferences', icon: Settings },
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-amber-500'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scroll Body */}
        <div className="overflow-y-auto p-6 flex-1 custom-scrollbar space-y-6">
          {/* TAB 1: ORDERS HISTORY & TRACKING */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Order History & Live Status
              </h4>

              {orders.length === 0 ? (
                <p className="text-xs text-zinc-500 py-8 text-center">No previous order history found.</p>
              ) : (
                orders.map(order => (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                      <div>
                        <span className="font-bold text-zinc-900 dark:text-white">Order #{order.id}</span>
                        <span className="ml-2 text-[10px] text-zinc-400">Placed on {order.date}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-500/10 text-emerald-500'
                              : order.status === 'Cancelled'
                              ? 'bg-rose-500/10 text-rose-500'
                              : 'bg-amber-500/10 text-amber-500'
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="font-bold text-sm text-zinc-900 dark:text-white font-sans">${order.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Items Preview */}
                    <div className="space-y-2">
                      {order.items.map(item => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={item.product.images[0]} alt="p" referrerPolicy="no-referrer" className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <h5 className="font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-1">{item.product.title}</h5>
                              <span className="text-[10px] text-zinc-400">Qty: {item.quantity}</span>
                            </div>
                          </div>
                          <span className="font-bold text-zinc-800 dark:text-zinc-200">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800">
                      <button
                        onClick={() => setActiveOrderToTrack(order)}
                        className="text-amber-600 dark:text-amber-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Truck className="w-3.5 h-3.5" /> Track Live Delivery
                      </button>

                      {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                        <button
                          onClick={() => cancelOrder(order.id)}
                          className="text-rose-500 hover:underline cursor-pointer"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Saved Wishlist Items ({wishlistedProducts.length})
              </h4>

              {wishlistedProducts.length === 0 ? (
                <p className="text-xs text-zinc-500 py-8 text-center">Your wishlist is empty. Tap the heart icon on product cards to save items.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {wishlistedProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Manage Delivery Addresses
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {user.addresses.map(addr => (
                  <div key={addr.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1">
                    <span className="font-bold text-zinc-900 dark:text-white">{addr.name} ({addr.type})</span>
                    <p className="text-zinc-600 dark:text-zinc-400">{addr.street}, {addr.city}, {addr.state} {addr.pincode}</p>
                    <p className="text-zinc-500 font-mono text-[11px]">{addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: WALLET & REWARDS */}
          {activeTab === 'wallet' && (
            <div className="space-y-6 text-xs">
              {/* Wallet Balance Summary Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-orange-600 via-amber-600 to-amber-700 text-white shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-100 block">Available Wallet Balance</span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight mt-1">
                      {formatPrice(user.walletBalance, currency)}
                    </h3>
                    <p className="text-xs text-orange-100/90 mt-0.5">
                      Equivalent to {currency === 'INR' ? `$${user.walletBalance.toFixed(2)} USD` : `₹${(user.walletBalance * 85).toLocaleString('en-IN')} INR`}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <Wallet className="w-6 h-6" />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-black/20 border border-white/10 text-xs space-y-1">
                  <div className="flex items-center justify-between text-orange-100">
                    <span>• Order Return Refund (#ORD-1092)</span>
                    <span className="font-mono font-bold">$300.00 (₹25,500)</span>
                  </div>
                  <div className="flex items-center justify-between text-orange-100">
                    <span>• Welcome Bonus & Referral Cashback</span>
                    <span className="font-mono font-bold">$150.00 (₹12,750)</span>
                  </div>
                </div>

                {/* Withdraw / Transfer Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={() => {
                      setWithdrawAmount(user.walletBalance);
                      setPayoutSuccess(null);
                      setIsWithdrawModalOpen(true);
                    }}
                    disabled={user.walletBalance <= 0}
                    className="px-5 py-2.5 rounded-2xl bg-white text-orange-700 font-extrabold text-xs hover:bg-orange-50 transition-all cursor-pointer shadow-md flex items-center gap-2 disabled:opacity-50"
                  >
                    <Building2 className="w-4 h-4 text-orange-600" />
                    <span>Withdraw Money to Bank Account / UPI</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsProfileOpen(false);
                      showToast('Your wallet balance will be applied automatically at checkout!');
                    }}
                    className="px-4 py-2.5 rounded-2xl bg-black/30 hover:bg-black/40 text-white font-bold text-xs transition-all cursor-pointer border border-white/20"
                  >
                    Shop Using Wallet Balance
                  </button>
                </div>
              </div>

              {/* Bank Account Withdrawal Modal */}
              {isWithdrawModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
                  <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl space-y-5">
                    <button
                      onClick={() => setIsWithdrawModalOpen(false)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div>
                      <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-600 flex items-center justify-center mb-3">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Withdraw to Bank Account / UPI</h3>
                      <p className="text-xs text-zinc-500">
                        Transfer your wallet balance ({formatPrice(user.walletBalance, currency)}) instantly to your Indian bank account or UPI ID.
                      </p>
                    </div>

                    {payoutSuccess ? (
                      /* Success Screen */
                      <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                        <div>
                          <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                            Bank Transfer Initiated Successfully!
                          </h4>
                          <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">
                            Amount of <strong>{formatPrice(payoutSuccess.amount, currency)}</strong> sent to {payoutSuccess.destination}.
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-200 dark:border-emerald-800/50 text-[11px] font-mono text-zinc-700 dark:text-zinc-300 space-y-1 text-left">
                          <p>• Payout Ref ID: <span className="font-bold">{payoutSuccess.refId}</span></p>
                          <p>• IMPS UTR: <span className="font-bold">{payoutSuccess.utr}</span></p>
                          <p>• Gateway: RazorpayX Instant Payout</p>
                          <p>• Status: <span className="text-emerald-600 font-bold">Processed (SMS Sent)</span></p>
                        </div>
                        <button
                          onClick={() => setIsWithdrawModalOpen(false)}
                          className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold cursor-pointer hover:bg-emerald-500"
                        >
                          Done
                        </button>
                      </div>
                    ) : (
                      /* Transfer Form */
                      <div className="space-y-4">
                        {/* Amount Input */}
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                            Withdrawal Amount
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              min={1}
                              max={user.walletBalance}
                              value={withdrawAmount}
                              onChange={e => setWithdrawAmount(Math.min(user.walletBalance, Math.max(0, Number(e.target.value))))}
                              className="w-full pl-8 pr-16 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-mono text-sm font-bold text-zinc-900 dark:text-white outline-none focus:border-orange-500"
                            />
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-zinc-400">$</span>
                            <button
                              type="button"
                              onClick={() => setWithdrawAmount(user.walletBalance)}
                              className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-md bg-orange-500/10 text-orange-600 text-[10px] font-bold uppercase hover:bg-orange-500/20 cursor-pointer"
                            >
                              Withdraw All
                            </button>
                          </div>
                          <p className="text-[10px] text-zinc-400">
                            Maximum available: {formatPrice(user.walletBalance, currency)}
                          </p>
                        </div>

                        {/* Payout Method Selection */}
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                            Payout Method
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setPayoutMethod('upi')}
                              className={`p-3 rounded-xl border text-xs font-bold cursor-pointer flex flex-col items-center gap-1 transition-all ${
                                payoutMethod === 'upi'
                                  ? 'bg-orange-500/10 border-orange-500 text-orange-600'
                                  : 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                              }`}
                            >
                              <Send className="w-4 h-4" />
                              <span>Instant UPI (PhonePe / GPay)</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setPayoutMethod('bank')}
                              className={`p-3 rounded-xl border text-xs font-bold cursor-pointer flex flex-col items-center gap-1 transition-all ${
                                payoutMethod === 'bank'
                                  ? 'bg-orange-500/10 border-orange-500 text-orange-600'
                                  : 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                              }`}
                            >
                              <Building2 className="w-4 h-4" />
                              <span>Bank NEFT / IMPS</span>
                            </button>
                          </div>
                        </div>

                        {/* Method Specific Fields */}
                        {payoutMethod === 'upi' ? (
                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                              UPI ID / VPA Address
                            </label>
                            <input
                              type="text"
                              value={upiId}
                              onChange={e => setUpiId(e.target.value)}
                              placeholder="e.g. 9876543210@ybl or user@okaxis"
                              className="w-full p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono text-zinc-900 dark:text-white outline-none focus:border-orange-500"
                            />
                            <p className="text-[10px] text-zinc-400">Works with PhonePe, Google Pay, Paytm, BHIM, and CRED.</p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div>
                              <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">Account Holder Name</label>
                              <input
                                type="text"
                                value={accountHolder}
                                onChange={e => setAccountHolder(e.target.value)}
                                className="w-full p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white outline-none"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">Bank Account No.</label>
                                <input
                                  type="text"
                                  value={accountNumber}
                                  onChange={e => setAccountNumber(e.target.value)}
                                  className="w-full p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono text-zinc-900 dark:text-white outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">Bank IFSC Code</label>
                                <input
                                  type="text"
                                  value={ifscCode}
                                  onChange={e => setIfscCode(e.target.value)}
                                  className="w-full p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono uppercase text-zinc-900 dark:text-white outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Submit Button */}
                        <button
                          type="button"
                          disabled={isProcessingPayout || withdrawAmount <= 0}
                          onClick={() => {
                            if (withdrawAmount <= 0) return;
                            setIsProcessingPayout(true);
                            setTimeout(() => {
                              const refId = `RZP_PAYOUT_${Math.floor(10000000 + Math.random() * 90000000)}`;
                              const utr = `IMPS${Math.floor(100000000000 + Math.random() * 900000000000)}`;
                              const dest = payoutMethod === 'upi' ? upiId : `${accountHolder} (${accountNumber.slice(-4)})`;

                              setUser(prev => ({
                                ...prev,
                                walletBalance: prev.walletBalance - withdrawAmount,
                              }));

                              setTransactions(prev => [
                                {
                                  id: refId,
                                  type: 'Debit',
                                  desc: `Bank Transfer to ${dest}`,
                                  date: new Date().toISOString().split('T')[0],
                                  amount: withdrawAmount,
                                },
                                ...prev,
                              ]);

                              setIsProcessingPayout(false);
                              setPayoutSuccess({
                                amount: withdrawAmount,
                                destination: dest,
                                refId,
                                utr,
                              });

                              showToast(`Successfully transferred ${formatPrice(withdrawAmount, currency)} to your Bank Account!`);
                            }, 1500);
                          }}
                          className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs cursor-pointer transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          {isProcessingPayout ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>Processing Instant IMPS Transfer...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              <span>Transfer {formatPrice(withdrawAmount, currency)} to Bank Now</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Transaction History */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                  Wallet Statement & Transfer Log
                </h4>
                <div className="space-y-2">
                  {transactions.map(t => (
                    <div key={t.id} className="p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'Credit' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
                          {t.type === 'Credit' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="font-bold text-zinc-900 dark:text-white">{t.desc}</p>
                          <span className="text-[10px] text-zinc-400 font-mono">{t.id} • {t.date}</span>
                        </div>
                      </div>
                      <span className={`font-mono font-bold ${t.type === 'Credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                        {t.type === 'Credit' ? '+' : '-'}{formatPrice(t.amount, currency)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Referral Box */}
              <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                <h4 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-orange-500" /> Refer & Earn Loyalty Cashback
                </h4>
                <p className="text-zinc-500">Share your invite link with friends to get ₹500 ($50) wallet cashback on their first order.</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={`https://vantage.in/invite/${user.referralCode}`}
                    className="flex-1 p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-mono text-zinc-800 dark:text-zinc-200 text-xs"
                  />
                  <button onClick={handleCopyReferral} className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer transition-all">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PREFERENCES & SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-4 text-xs">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                App Preferences & Language
              </h4>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">Active Language</span>
                  <select
                    value={language}
                    onChange={e => setLanguage(e.target.value as any)}
                    className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none"
                  >
                    <option value="en">English</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="hi">हिंदी (Hindi)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">App Dark Theme</span>
                  <button onClick={toggleTheme} className="p-2 rounded-xl bg-amber-500/10 text-amber-500 font-bold cursor-pointer">
                    {theme === 'dark' ? 'Dark Mode Active' : 'Light Mode Active'}
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">User Access Role</span>
                  <button
                    onClick={toggleUserRole}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 text-zinc-950 font-bold cursor-pointer"
                  >
                    Switch Role ({user.role.toUpperCase()})
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

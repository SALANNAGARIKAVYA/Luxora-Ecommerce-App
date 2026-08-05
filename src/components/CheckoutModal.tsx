import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Address, Order } from '../types';
import { getTranslation } from '../utils/translations';
import {
  X,
  MapPin,
  Clock,
  CreditCard,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Download,
  Building,
  Plus,
  ArrowRight,
  Wallet,
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    user,
    addAddress,
    cartTotals,
    createOrder,
    setActiveOrderToTrack,
    setIsProfileOpen,
    setIsOrderLifecycleOpen,
    language,
    showToast,
  } = useApp();

  const [step, setStep] = useState<'address' | 'slot' | 'payment' | 'confirmation'>('address');
  const [selectedAddress, setSelectedAddress] = useState<Address>(user.addresses[0] || {} as Address);
  const [selectedSlot, setSelectedSlot] = useState('Standard Express (2-3 Days)');
  const [selectedPayment, setSelectedPayment] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash On Delivery' | 'Wallet' | 'Stripe' | 'PayPal'>('UPI');
  const [upiId, setUpiId] = useState('sophia@upi');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  // New Address Form
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');

  if (!isCheckoutOpen) return null;

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet || !newCity || !newPincode) return;
    const addr: Address = {
      id: `addr-${Date.now()}`,
      name: user.name,
      phone: user.phone,
      street: newStreet,
      city: newCity,
      state: newState || 'CA',
      pincode: newPincode,
      country: 'United States',
      isDefault: false,
      type: 'Home',
    };
    addAddress(addr);
    setSelectedAddress(addr);
    setShowAddAddressForm(false);
  };

  const handlePlaceOrder = () => {
    const order = createOrder({
      deliveryAddress: selectedAddress,
      paymentMethod: selectedPayment,
      deliverySlot: selectedSlot,
    });
    setPlacedOrder(order);
    setStep('confirmation');
    showToast(`Order #${order.id} placed successfully!`);
  };

  const handleDownloadInvoice = () => {
    showToast('Downloading Tax Invoice PDF...');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-serif font-bold text-zinc-900 dark:text-white">
                Enterprise Secure Checkout
              </h3>
              <button
                onClick={() => setIsOrderLifecycleOpen(true)}
                className="text-[11px] text-amber-500 hover:underline font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 cursor-pointer"
              >
                How Fulfillment & Shipping Works?
              </button>
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">256-Bit SSL Encrypted Payment (Stripe / Razorpay Authorized)</p>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-amber-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps Breadcrumb Progress Bar */}
        {step !== 'confirmation' && (
          <div className="flex items-center justify-around px-6 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
            <span className={`flex items-center gap-1.5 ${step === 'address' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
              <MapPin className="w-4 h-4" /> 1. Address
            </span>
            <span className="text-zinc-400">→</span>
            <span className={`flex items-center gap-1.5 ${step === 'slot' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
              <Clock className="w-4 h-4" /> 2. Delivery Slot
            </span>
            <span className="text-zinc-400">→</span>
            <span className={`flex items-center gap-1.5 ${step === 'payment' ? 'text-amber-500 font-bold' : 'text-zinc-400'}`}>
              <CreditCard className="w-4 h-4" /> 3. Payment
            </span>
          </div>
        )}

        {/* Modal Scroll Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar">
          {/* STEP 1: ADDRESS SELECTION */}
          {step === 'address' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                  Select Delivery Address
                </h4>
                <button
                  onClick={() => setShowAddAddressForm(!showAddAddressForm)}
                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Address
                </button>
              </div>

              {/* Add Address Form */}
              {showAddAddressForm && (
                <form onSubmit={handleSaveAddress} className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-amber-500/30 space-y-3 text-xs">
                  <h5 className="font-bold text-zinc-900 dark:text-white">New Shipping Address</h5>
                  <input
                    type="text"
                    value={newStreet}
                    onChange={e => setNewStreet(e.target.value)}
                    placeholder="Street Address / Suite / Apartment"
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:border-amber-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newCity}
                      onChange={e => setNewCity(e.target.value)}
                      placeholder="City (e.g. San Francisco)"
                      className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:border-amber-500"
                    />
                    <input
                      type="text"
                      value={newPincode}
                      onChange={e => setNewPincode(e.target.value)}
                      placeholder="Pincode / Zip"
                      className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:border-amber-500"
                    />
                  </div>
                  <button type="submit" className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold cursor-pointer">
                    Save Address
                  </button>
                </form>
              )}

              {/* Address List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {user.addresses.map(addr => {
                  const isSelected = selectedAddress.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 text-xs relative ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500 shadow-md ring-1 ring-amber-500'
                          : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-zinc-900 dark:text-white">{addr.name} ({addr.type})</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400">{addr.street}, {addr.city}, {addr.state} {addr.pincode}</p>
                      <p className="text-zinc-500 font-mono text-[11px]">{addr.phone}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep('slot')}
                  className="px-6 py-3 rounded-2xl bg-amber-500 text-zinc-950 font-bold text-xs flex items-center gap-2 cursor-pointer hover:bg-amber-400"
                >
                  <span>Continue to Delivery Slot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DELIVERY SLOT */}
          {step === 'slot' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Select Preferred Delivery Time Slot
              </h4>

              <div className="space-y-3 text-xs">
                {[
                  { name: 'Standard Express (2-3 Days)', desc: 'Guaranteed delivery by FedEx / DHL', fee: 'FREE' },
                  { name: 'Morning Slot (9:00 AM - 1:00 PM)', desc: 'Priority morning delivery window', fee: '$5.00' },
                  { name: 'Evening VIP Slot (5:00 PM - 9:00 PM)', desc: 'After hours executive delivery', fee: '$8.00' },
                ].map(slot => (
                  <div
                    key={slot.name}
                    onClick={() => setSelectedSlot(slot.name)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      selectedSlot === slot.name
                        ? 'bg-amber-500/10 border-amber-500 shadow-md ring-1 ring-amber-500'
                        : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <h5 className="font-bold text-zinc-900 dark:text-white">{slot.name}</h5>
                      <p className="text-zinc-500">{slot.desc}</p>
                    </div>
                    <span className="font-bold text-amber-500 font-mono">{slot.fee}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button onClick={() => setStep('address')} className="text-xs font-bold text-zinc-500 hover:underline cursor-pointer">
                  ← Back to Address
                </button>
                <button
                  onClick={() => setStep('payment')}
                  className="px-6 py-3 rounded-2xl bg-amber-500 text-zinc-950 font-bold text-xs flex items-center gap-2 cursor-pointer hover:bg-amber-400"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {step === 'payment' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Select Payment Method
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { id: 'UPI', label: 'Instant UPI', icon: QrCode },
                  { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
                  { id: 'Wallet', label: `Wallet ($${user.walletBalance})`, icon: Wallet },
                  { id: 'Cash On Delivery', label: 'Cash on Delivery', icon: Building },
                ].map(pm => {
                  const Icon = pm.icon;
                  const isSelected = selectedPayment === pm.id;
                  return (
                    <button
                      key={pm.id}
                      onClick={() => setSelectedPayment(pm.id as any)}
                      className={`p-3.5 rounded-2xl border font-bold flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg scale-105'
                          : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Payment Specific Input Field */}
              {selectedPayment === 'UPI' && (
                <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                  <label className="font-semibold text-zinc-800 dark:text-zinc-200">Enter Virtual Payment Address (VPA / UPI ID)</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={e => setUpiId(e.target.value)}
                    placeholder="e.g. sophia@upi or 9876543210@paytm"
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:border-amber-500 font-mono"
                  />
                  <p className="text-[11px] text-zinc-500">Supports Google Pay, PhonePe, Paytm, and all BHIM UPI apps.</p>
                </div>
              )}

              {/* Order Summary Box */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
                <div className="flex justify-between font-bold text-zinc-900 dark:text-white">
                  <span>Grand Total to Pay:</span>
                  <span className="text-amber-500 font-sans text-base">${cartTotals.grandTotal.toFixed(2)}</span>
                </div>
                <p className="text-[11px] text-zinc-500">Includes $15.00 Express Delivery + Taxes</p>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button onClick={() => setStep('slot')} className="text-xs font-bold text-zinc-500 hover:underline cursor-pointer">
                  ← Back to Slot
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-extrabold text-xs shadow-xl shadow-amber-500/20 cursor-pointer hover:from-amber-400 hover:to-amber-500"
                >
                  Confirm & Authorize Order (${cartTotals.grandTotal.toFixed(2)})
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CONFIRMATION & RECEIPT INVOICE */}
          {step === 'confirmation' && placedOrder && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                  Order Successfully Placed!
                </h3>
                <p className="text-xs text-zinc-500">
                  Thank you for shopping with Aura Luxe. Your order <span className="font-mono font-bold text-amber-500">#{placedOrder.id}</span> is confirmed.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-left max-w-md mx-auto space-y-2">
                <div className="flex justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-500">Tracking Number:</span>
                  <span className="font-mono font-bold text-amber-500">{placedOrder.trackingId}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-500">Estimated Delivery:</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{placedOrder.estimatedDeliveryDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Payment Method:</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{placedOrder.paymentMethod}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadInvoice}
                  className="px-5 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-bold text-xs border border-zinc-200 dark:border-zinc-800 flex items-center gap-2 cursor-pointer hover:border-amber-500"
                >
                  <Download className="w-4 h-4 text-amber-500" />
                  <span>Download Tax Invoice PDF</span>
                </button>

                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setActiveOrderToTrack(placedOrder);
                    setIsProfileOpen(true);
                  }}
                  className="px-6 py-3 rounded-2xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-lg cursor-pointer hover:bg-amber-400"
                >
                  Track Order Live
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

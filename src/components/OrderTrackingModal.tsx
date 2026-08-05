import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { D3CarrierMap } from './D3CarrierMap';
import {
  X,
  Truck,
  MapPin,
  CheckCircle2,
  Clock,
  PackageCheck,
  ShieldCheck,
  Copy,
  Phone,
  ArrowRight,
  ExternalLink,
  Navigation,
  RefreshCw,
  Building2,
  FileText,
  Sparkles,
} from 'lucide-react';
import { OrderStatus } from '../types';

export const OrderTrackingModal: React.FC = () => {
  const { activeOrderToTrack, setActiveOrderToTrack, showToast } = useApp();
  const [isAdvancingStep, setIsAdvancingStep] = useState(false);

  if (!activeOrderToTrack) return null;

  const order = activeOrderToTrack;

  const handleCopyTracking = () => {
    navigator.clipboard?.writeText(order.trackingId);
    showToast(`Tracking ID ${order.trackingId} copied to clipboard!`);
  };

  const statusOrder: OrderStatus[] = ['Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
  const currentStatusIndex = statusOrder.indexOf(order.status as OrderStatus);

  // Allow advancing the order status in real-time simulation
  const handleAdvanceTransit = () => {
    if (currentStatusIndex < statusOrder.length - 1) {
      setIsAdvancingStep(true);
      setTimeout(() => {
        const nextStatus = statusOrder[currentStatusIndex + 1];
        order.status = nextStatus;
        order.timeline = order.timeline.map((t) => {
          if (t.status === nextStatus) {
            return {
              ...t,
              completed: true,
              date: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
            };
          }
          return t;
        });
        setIsAdvancingStep(false);
        showToast(`Live Update: Order #${order.id} status updated to ${nextStatus}!`);
      }, 800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-zinc-900 via-amber-950 to-zinc-900 text-white flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-extrabold uppercase tracking-widest border border-amber-500/30 flex items-center gap-1">
                <Truck className="w-3 h-3 text-amber-400 animate-pulse" /> Live Courier GPS Tracking
              </span>
              <span className="text-xs text-zinc-400 font-mono">Order #{order.id}</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-white mt-1">
              SHIPMENT & <span className="text-amber-400 italic">DELIVERY TRACKER</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyTracking}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <Copy className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-mono">{order.trackingId}</span>
            </button>

            <button
              onClick={() => setActiveOrderToTrack(null)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar">
          {/* Live GPS Route Card with D3 Interactive Visualization */}
          <div className="p-5 rounded-2xl bg-zinc-900 text-white border border-zinc-800 relative overflow-hidden space-y-4 shadow-inner">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs">
                <Navigation className="w-4 h-4 text-amber-400 animate-spin" />
                <span className="font-bold uppercase tracking-wider text-amber-400">FedEx Express Air Route</span>
                <span className="text-zinc-400 font-mono text-[11px]">• Vehicle #EV-882</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleAdvanceTransit}
                  disabled={isAdvancingStep || order.status === 'Delivered'}
                  className="px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-[11px] uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <RefreshCw className={`w-3 h-3 ${isAdvancingStep ? 'animate-spin' : ''}`} />
                  <span>{order.status === 'Delivered' ? 'Delivery Complete' : 'Simulate Next Transit Step'}</span>
                </button>
              </div>
            </div>

            {/* D3 Interactive Carrier Map Component */}
            <D3CarrierMap order={order} />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Estimated Window</span>
                <span className="text-white font-medium">{order.deliverySlot}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Carrier Partner</span>
                <span className="text-amber-400 font-semibold">FedEx Air Priority</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Courier Phone</span>
                <span className="text-white font-mono">+1 (800) 463-3339</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Insured Value</span>
                <span className="text-emerald-400 font-bold font-mono">${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Timeline Milestones */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Real-Time Milestone Progress</span>
            </h4>

            <div className="space-y-3">
              {order.timeline.map((step, idx) => {
                const isCurrent = step.status === order.status;
                const isDone = step.completed || idx <= currentStatusIndex;

                return (
                  <div
                    key={step.status}
                    className={`p-4 rounded-2xl border transition-all flex items-start gap-3 text-xs ${
                      isCurrent
                        ? 'bg-amber-500/10 border-amber-500 dark:bg-amber-500/10'
                        : isDone
                        ? 'bg-zinc-50 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800'
                        : 'bg-zinc-50/50 dark:bg-zinc-900/20 border-zinc-100 dark:border-zinc-900 opacity-60'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mt-0.5 shrink-0 ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="font-bold text-sm text-zinc-900 dark:text-white">
                          {step.status}
                        </span>
                        <span className="text-[11px] text-zinc-500 font-mono">{step.date}</span>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400 mt-0.5 text-xs">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Package Contents & Shipping Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Package Items */}
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3 text-xs">
              <h5 className="font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-amber-500" /> Package Contents
              </h5>

              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700"
                      />
                      <div>
                        <h6 className="font-bold text-zinc-800 dark:text-zinc-200 line-clamp-1">{item.product.title}</h6>
                        <span className="text-[10px] text-zinc-500">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-bold text-zinc-900 dark:text-white font-mono">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3 text-xs">
              <h5 className="font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" /> Delivery Address
              </h5>

              {order.deliveryAddress ? (
                <div className="space-y-1 text-zinc-700 dark:text-zinc-300">
                  <p className="font-bold text-zinc-900 dark:text-white">{order.deliveryAddress.name} ({order.deliveryAddress.type})</p>
                  <p>{order.deliveryAddress.street}, {order.deliveryAddress.city}</p>
                  <p>{order.deliveryAddress.state} {order.deliveryAddress.pincode}</p>
                  <p className="font-mono text-[11px] text-zinc-500 mt-1">{order.deliveryAddress.phone}</p>
                </div>
              ) : (
                <p className="text-zinc-500 italic">Address details associated with user profile.</p>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-zinc-100 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-zinc-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>24/7 White-Glove Logistics Concierge Support</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                showToast('Connecting to FedEx Courier Dispatch Concierge...');
              }}
              className="px-4 py-2 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-bold cursor-pointer transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>Contact Courier</span>
            </button>

            <button
              onClick={() => setActiveOrderToTrack(null)}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Close Tracker
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

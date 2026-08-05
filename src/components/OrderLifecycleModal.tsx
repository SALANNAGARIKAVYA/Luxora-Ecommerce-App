import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  CreditCard,
  Building2,
  PackageCheck,
  Truck,
  CheckCircle2,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  Layers,
  Zap,
} from 'lucide-react';

const simulationRoutes = [
  {
    id: 'milan-ny',
    title: 'Milan Horology Atelier → New York, USA',
    origin: 'Milan, Italy Hub',
    destination: 'New York, NY',
    carrier: 'DHL Express Air White-Glove',
    estTime: '28 Hours',
  },
  {
    id: 'paris-london',
    title: 'Paris Couture Atelier → London, UK',
    origin: 'Paris, France Hub',
    destination: 'London, Mayfair',
    carrier: 'FedEx Priority Concierge',
    estTime: '18 Hours',
  },
  {
    id: 'tokyo-dubai',
    title: 'Tokyo Audio Lab → Dubai, UAE',
    origin: 'Ginza, Tokyo Hub',
    destination: 'Dubai Marina',
    carrier: 'Emirates SkyCargo Express',
    estTime: '36 Hours',
  },
];

export const OrderLifecycleModal: React.FC = () => {
  const { isOrderLifecycleOpen, setIsOrderLifecycleOpen } = useApp();
  const [selectedRoute, setSelectedRoute] = useState(simulationRoutes[0]);
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!isOrderLifecycleOpen) return null;

  const runSimulation = () => {
    setIsSimulating(true);
    setSimStep(1);

    const stepInterval = setInterval(() => {
      setSimStep((prev) => {
        if (prev >= 5) {
          clearInterval(stepInterval);
          setIsSimulating(false);
          return 5;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const resetSim = () => {
    setSimStep(0);
    setIsSimulating(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-[#080808] text-white rounded-3xl border border-white/10 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-neutral-900 border-b border-white/10 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                  Fulfillment Transparency Engine
                </span>
              </div>
              <h2 className="text-xl font-light font-sans tracking-tight text-white mt-0.5">
                ORDER LIFECYCLE & <span className="font-serif italic text-amber-400">BACKEND ORCHESTRATION</span>
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsOrderLifecycleOpen(false)}
            className="p-2.5 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-colors border border-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-10 custom-scrollbar">
          {/* Executive Summary Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-amber-950/30 border border-white/10 relative overflow-hidden">
            <div className="relative z-10 space-y-3 max-w-3xl">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>How Orders Work at Vantage Global</span>
              </div>
              <p className="text-sm text-white/80 font-light leading-relaxed">
                Unlike standard e-commerce platforms that delay fulfillment through third-party drop-shippers, Vantage operates an automated order routing matrix directly connecting client checkouts with our verified regional ateliers in Milan, Paris, Tokyo, and New York.
              </p>
            </div>
          </div>

          {/* SECTION 1: Interactive Order Simulation Sandbox */}
          <div className="bg-neutral-900/60 p-6 rounded-2xl border border-white/10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-light tracking-tight text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Interactive Route Simulator</span>
                </h3>
                <p className="text-xs text-white/40 font-light">
                  Simulate live order dispatch, Stripe/Razorpay payment authorization, and white-glove shipping.
                </p>
              </div>

              {/* Route Selector */}
              <div className="flex flex-wrap gap-2">
                {simulationRoutes.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setSelectedRoute(r);
                      resetSim();
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                      selectedRoute.id === r.id
                        ? 'bg-amber-500 text-black border-amber-400'
                        : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                    }`}
                  >
                    {r.origin.split(' ')[0]} → {r.destination.split(',')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Route Meta Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
              <div>
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">Origin Atelier</span>
                <span className="text-white font-medium">{selectedRoute.origin}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">Destination</span>
                <span className="text-white font-medium">{selectedRoute.destination}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">Logistics Partner</span>
                <span className="text-amber-400 font-medium">{selectedRoute.carrier}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">Transit Guarantee</span>
                <span className="text-emerald-400 font-medium font-mono">{selectedRoute.estTime}</span>
              </div>
            </div>

            {/* Simulation Controls */}
            <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/5">
              <button
                onClick={runSimulation}
                disabled={isSimulating}
                className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-500 transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isSimulating ? 'Simulating Workflow...' : 'Simulate Order Route'}</span>
              </button>

              {simStep > 0 && (
                <button
                  onClick={resetSim}
                  className="text-xs text-white/50 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

            {/* Simulation Progress Tracker */}
            {simStep > 0 && (
              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/10">
                  <div
                    className="bg-amber-500 h-full transition-all duration-500"
                    style={{ width: `${(simStep / 5) * 100}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {[
                    { title: '1. Payment', sub: '3DS Encrypted' },
                    { title: '2. Route', sub: 'Atelier Assigned' },
                    { title: '3. Packaging', sub: 'Holographic Seal' },
                    { title: '4. Express Air', sub: 'DHL Air Dispatch' },
                    { title: '5. Hand-off', sub: 'OTP Verified' },
                  ].map((st, idx) => {
                    const active = simStep >= idx + 1;
                    return (
                      <div
                        key={st.title}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          active
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                            : 'bg-black/20 border-white/5 text-white/30'
                        }`}
                      >
                        <div className="text-[11px] font-bold">{st.title}</div>
                        <div className="text-[9px] font-mono opacity-80">{st.sub}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* SECTION 2: Deep-Dive 5-Phase Architecture Breakdown */}
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-xl font-light tracking-tight text-white">
                THE 5-PHASE <span className="font-serif italic text-amber-400">LOGISTICS PIPELINE</span>
              </h3>
              <p className="text-xs text-white/40">From initial click to secure white-glove arrival at your door.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phase 1 */}
              <div className="p-5 rounded-2xl bg-neutral-900 border border-white/5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                  01
                </div>
                <h4 className="font-semibold text-white text-base flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-amber-400" />
                  Stripe & Razorpay Payment Escrow
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  When you press "Place Order", your funds are authenticated via 256-bit SSL 3D-Secure 2.0 gateway protocols. Funds are held in a secure escrow vault until fulfillment dispatch is confirmed.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-white/40">
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">PCI-DSS L1</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Instant Receipt</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Zero Chargeback Risk</span>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="p-5 rounded-2xl bg-neutral-900 border border-white/5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                  02
                </div>
                <h4 className="font-semibold text-white text-base flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-400" />
                  Automated Regional Atelier Routing
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  Our backend routing algorithm analyzes your delivery location and immediately assigns the order to the closest flagship atelier (Milan, Paris, Tokyo, Geneva, New York) containing fresh inventory.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-white/40">
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Smart Matrix Routing</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Direct Hub Stock</span>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="p-5 rounded-2xl bg-neutral-900 border border-white/5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                  03
                </div>
                <h4 className="font-semibold text-white text-base flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-amber-400" />
                  Atelier Prep & Holographic Certification
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  Master artisans inspect each garment or timepiece, affix a unique tamper-evident holographic serial seal, and package the item in velvet-lined, shock-absorbent archival casing.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-white/40">
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Provenance Serial</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Climate Shield</span>
                </div>
              </div>

              {/* Phase 4 */}
              <div className="p-5 rounded-2xl bg-neutral-900 border border-white/5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                  04
                </div>
                <h4 className="font-semibold text-white text-base flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-400" />
                  Insured Air Express Courier (DHL / FedEx)
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  Who handles physical shipping? Packages are dispatched via priority express logistics partners (DHL Express Air or FedEx Priority Courier) with 100% full transit insurance and live GPS telemetry.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-white/40">
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">Full Transit Insurance</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/5">GPS Telemetry</span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Vantage vs. Traditional E-Commerce Comparison */}
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-xl font-light tracking-tight text-white">
                VANTAGE VS <span className="font-serif italic text-amber-400">TRADITIONAL E-COMMERCE</span>
              </h3>
              <p className="text-xs text-white/40">Comparison of operations, fulfillment speeds, and security standards.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Feature Standard</th>
                    <th className="py-3 px-4 text-amber-400">Vantage Global Platform</th>
                    <th className="py-3 px-4">Traditional Mass Retailers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">Sourcing & Provenance</td>
                    <td className="py-3 px-4 text-amber-300 font-medium">Direct Flagship Ateliers (Milan, Paris, Tokyo)</td>
                    <td className="py-3 px-4 text-white/50">Multi-tier third party wholesalers</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">Logistics & Courier</td>
                    <td className="py-3 px-4 text-amber-300 font-medium">DHL/FedEx Air Express White-Glove (24-48h)</td>
                    <td className="py-3 px-4 text-white/50">Standard postal ground (5–10 business days)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">Authenticity Protection</td>
                    <td className="py-3 px-4 text-amber-300 font-medium">Holographic Serial Seal + Guarantee Certificate</td>
                    <td className="py-3 px-4 text-white/50">Basic barcode sticker</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">Return Experience</td>
                    <td className="py-3 px-4 text-amber-300 font-medium">30-Day Complimentary Doorstep Concierge Pickup</td>
                    <td className="py-3 px-4 text-white/50">Self-postage / paid shipping labels</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 4: Frequently Asked Questions Accordion */}
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-xl font-light tracking-tight text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>FREQUENTLY ASKED <span className="font-serif italic text-amber-400">QUESTIONS</span></span>
              </h3>
            </div>

            <div className="space-y-3">
              {[
                {
                  q: 'Who actually handles the physical shipping and delivery?',
                  a: 'All items are packaged directly by trained artisans at our regional ateliers and handed over to our premier courier partners—primarily DHL Express Air or FedEx Priority Courier. For local flagship metropolitan areas, private white-glove couriers make direct hand-deliveries.',
                },
                {
                  q: 'Does placing an order in the demo app trigger a real charge?',
                  a: 'Our demo checkout simulates full Stripe and Razorpay payment authorization flows seamlessly. You can test order creation, view generated order tracking numbers, and experience full fulfillment status updates in real time.',
                },
                {
                  q: 'How do I track my package after ordering?',
                  a: 'Once an order is created, click "Order History" or "Track Shipment" in the top header or user profile. You will see a live step-by-step progress tracker with tracking codes and estimated delivery windows.',
                },
                {
                  q: 'What is the return policy if I am unsatisfied?',
                  a: 'We offer a 30-day white-glove return policy. Simply request a return through your account, and our courier partner will schedule a complimentary doorstep pickup at your convenience.',
                },
              ].map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="p-4 rounded-xl bg-neutral-900 border border-white/5 transition-all cursor-pointer"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <div className="flex items-center justify-between text-sm font-medium text-white">
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-amber-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </div>
                    {isOpen && (
                      <p className="mt-2 text-xs text-white/60 font-light leading-relaxed border-t border-white/5 pt-2">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-neutral-900 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-white/60">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>24/7 VIP Concierge & Order Assistance Available</span>
          </div>
          <button
            onClick={() => setIsOrderLifecycleOpen(false)}
            className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-500 transition-colors cursor-pointer"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};

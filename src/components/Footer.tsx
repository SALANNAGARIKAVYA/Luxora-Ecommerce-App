import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import { Sparkles, ShieldCheck, Truck, RotateCcw, Lock, ArrowRight, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, setFilters, setIsAiConciergeOpen, setIsOrderLifecycleOpen, showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Subscribed! VIP Welcome Promo Code VANTAGE15 sent to your inbox.');
    setEmail('');
  };

  return (
    <footer className="bg-[#050505] text-white/60 text-xs border-t border-white/10 pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Value Proposition Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 rounded-3xl bg-neutral-900 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Global Express</h5>
              <p className="text-[11px] text-white/40">Complimentary over $150</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Provenance Guarantee</h5>
              <p className="text-[11px] text-white/40">Direct atelier sourcing</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">White-Glove Returns</h5>
              <p className="text-[11px] text-white/40">30-day complimentary pick-up</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Encrypted Vault</h5>
              <p className="text-[11px] text-white/40">256-bit SSL secured checkouts</p>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Info & Newsletter */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-black flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-xl font-serif font-bold text-amber-500 tracking-tighter uppercase italic">
                VANTAGE GLOBAL
              </h4>
            </div>

            <p className="text-white/40 text-xs leading-relaxed max-w-sm font-light">
              Experience modern luxury e-commerce. Precision-milled titanium watches, haute couture, and architectural high-res audio.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                VIP Newsletter Access
              </span>
              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs text-white outline-none focus:border-amber-500/50"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-500 transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          {/* Quick Categories */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-widest">Collections</h5>
            <ul className="space-y-2 text-white/50 text-xs font-light">
              <li>
                <button onClick={() => setFilters(p => ({ ...p, category: 'jewellery' }))} className="hover:text-amber-400 cursor-pointer transition-colors">
                  Swiss Horology
                </button>
              </li>
              <li>
                <button onClick={() => setFilters(p => ({ ...p, category: 'women-fashion' }))} className="hover:text-amber-400 cursor-pointer transition-colors">
                  Women Haute Couture
                </button>
              </li>
              <li>
                <button onClick={() => setFilters(p => ({ ...p, category: 'men-fashion' }))} className="hover:text-amber-400 cursor-pointer transition-colors">
                  Men Executive Tailoring
                </button>
              </li>
              <li>
                <button onClick={() => setFilters(p => ({ ...p, category: 'electronics' }))} className="hover:text-amber-400 cursor-pointer transition-colors">
                  Spatial Audio & Tech
                </button>
              </li>
            </ul>
          </div>

          {/* Concierge & Support */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-widest">Concierge</h5>
            <ul className="space-y-2 text-white/50 text-xs font-light">
              <li>
                <button onClick={() => setIsAiConciergeOpen(true)} className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer">
                  AI Stylist Assistant
                </button>
              </li>
              <li>
                <button onClick={() => setIsOrderLifecycleOpen(true)} className="hover:text-amber-400 cursor-pointer transition-colors text-white/80 font-medium">
                  Order & Logistics Guide
                </button>
              </li>
              <li><button onClick={() => setIsOrderLifecycleOpen(true)} className="hover:text-amber-400 cursor-pointer transition-colors">Track Shipment & Routing</button></li>
              <li><span className="hover:text-amber-400 cursor-pointer transition-colors">Size Guide & Fit Advisor</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer transition-colors">Flagship Boutiques</span></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-widest">Client Service</h5>
            <ul className="space-y-2 text-white/50 text-xs font-light">
              <li><span className="hover:text-amber-400 cursor-pointer transition-colors">Privacy Policy</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer transition-colors">Terms of Service</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer transition-colors">Customs & Duties</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer transition-colors">Authenticity Certificate</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Status / Trending matching prompt template */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-wider text-white/40">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-white/20">Trending:</span>
              <span className="text-white/60 italic font-serif lowercase">Aurora Monolith, Mulberry Silk Evening Wear</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-white/60">Service Live</span>
            </div>
            <span>© {new Date().getFullYear()} VANTAGE GLOBAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

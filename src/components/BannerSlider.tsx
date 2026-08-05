import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/translations';
import { Sparkles, ArrowRight, Flame } from 'lucide-react';

const banners = [
  {
    id: 1,
    titleLead: 'THE',
    titleAccent: 'AURORA',
    titleEnd: 'MONOLITH',
    subtitle: 'Experience our most ambitious audio & horology feat. Precision-milled titanium meets architectural transparency.',
    offer: 'Limited Spring Release',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80',
    tag: 'Limited Spring Release',
    cta: 'Shop Now',
    category: 'jewellery',
  },
  {
    id: 2,
    titleLead: 'VANTAGE',
    titleAccent: 'VELVET',
    titleEnd: 'COUTURE',
    subtitle: 'Hand-draped Mulberry Silk Evening Gowns and bespoke Italian outerwear tailored for modern royalty.',
    offer: 'Autumn Atelier Collection',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
    tag: 'Haute Couture',
    cta: 'View Collection',
    category: 'women-fashion',
  },
  {
    id: 3,
    titleLead: 'SPATIAL',
    titleAccent: 'STUDIO',
    titleEnd: 'NODE X1',
    subtitle: 'High-Res Lossless Audio with real-time room acoustics modeling and acoustic carbon drivers.',
    offer: 'Architectural Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80',
    tag: 'Acoustic Masterpiece',
    cta: 'Discover Tech',
    category: 'electronics',
  },
];

export const BannerSlider: React.FC = () => {
  const { setFilters, setIsAiConciergeOpen } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % banners.length);
    }, 7000);
    return () => clearInterval(slideTimer);
  }, []);

  const slide = banners[activeSlide];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Container Grid matching theme */}
      <div className="relative bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden p-6 sm:p-12 flex flex-col md:flex-row gap-8 justify-between items-stretch">
        {/* Background Image Ambient Glow */}
        <div className="absolute inset-0 opacity-25 pointer-events-none overflow-hidden">
          <img
            src={slide.image}
            alt={slide.tag}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter blur-xl scale-110 transition-all duration-1000"
          />
        </div>

        {/* Left Section: Hero Content */}
        <div className="relative z-10 md:w-3/5 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">
                {slide.tag}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light leading-[0.95] tracking-tight text-white font-sans">
              {slide.titleLead} <span className="font-serif italic text-amber-400">{slide.titleAccent}</span> <br className="hidden sm:inline" />
              {slide.titleEnd}
            </h1>

            <p className="text-white/60 text-sm sm:text-base max-w-md font-light leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setFilters(prev => ({ ...prev, category: slide.category }))}
                className="bg-white text-black px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-amber-500 hover:text-black transition-colors cursor-pointer shadow-xl"
              >
                {slide.cta}
              </button>
              <button
                onClick={() => setIsAiConciergeOpen(true)}
                className="border border-white/20 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white rounded-sm hover:border-white transition-colors cursor-pointer flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>AI Stylist</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Nav */}
          <div className="flex gap-8 sm:gap-12 border-t border-white/10 pt-6">
            <div>
              <div className="text-2xl sm:text-3xl font-light mb-0.5 text-white">12</div>
              <div className="text-[10px] uppercase tracking-tighter text-white/40 font-bold">Categories</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-light mb-0.5 text-amber-400">4.9★</div>
              <div className="text-[10px] uppercase tracking-tighter text-white/40 font-bold">Avg Rating</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-light mb-0.5 text-white">24h</div>
              <div className="text-[10px] uppercase tracking-tighter text-white/40 font-bold">Express Delivery</div>
            </div>
          </div>
        </div>

        {/* Right Section: Featured Product Showcase Visual */}
        <div className="relative z-10 md:w-2/5 flex flex-col justify-end bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 p-6 overflow-hidden group">
          <div className="absolute top-4 right-4">
            <div className="w-10 h-10 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div className="h-48 sm:h-56 w-full rounded-xl overflow-hidden mb-4 border border-white/5">
            <img
              src={slide.image}
              alt={slide.titleAccent}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div>
            <div className="text-amber-500 text-[10px] font-bold mb-1 uppercase tracking-widest">
              Signature Edition
            </div>
            <h3 className="text-2xl font-serif text-white font-light mb-2">
              Vantage {slide.titleAccent}
            </h3>
            <div className="flex justify-between items-center pt-2 border-t border-white/10">
              <span className="text-lg font-mono text-amber-400">$899.00</span>
              <button
                onClick={() => setFilters(prev => ({ ...prev, category: slide.category }))}
                className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center items-center gap-3 mt-4">
        {banners.map((b, idx) => (
          <button
            key={b.id}
            onClick={() => setActiveSlide(idx)}
            className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
              activeSlide === idx ? 'w-10 bg-amber-500' : 'w-3 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

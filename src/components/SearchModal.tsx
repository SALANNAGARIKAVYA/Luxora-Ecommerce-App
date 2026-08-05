import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Mic, QrCode, Sparkles, X, ArrowRight, Camera, Check } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setFilters, products, setSelectedProduct } = useApp();
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isScanningBarcode, setIsScanningBarcode] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{ explanation?: string; matchingIds?: string[] } | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  if (!isSearchOpen) return null;

  const handleVoiceSearch = () => {
    setIsListening(true);
    setTimeout(() => {
      setQuery('Luxury chronograph leather watch under $600');
      setIsListening(false);
    }, 2000);
  };

  const handleBarcodeScan = () => {
    setIsScanningBarcode(true);
    setTimeout(() => {
      setQuery('AUR-W-9021');
      setIsScanningBarcode(false);
    }, 2500);
  };

  const handleAiSmartSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoadingAi(true);
    setAiAnalysis(null);

    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query }),
      });
      const data = await res.json();
      setAiAnalysis({
        explanation: data.explanation,
        matchingIds: data.matchingProductIds,
      });
    } catch (err) {
      console.error('AI search failed', err);
    } finally {
      setIsLoadingAi(false);
    }

    setFilters(prev => ({ ...prev, searchQuery: query, category: 'all' }));
  };

  const matchingProducts = aiAnalysis?.matchingIds
    ? products.filter(p => aiAnalysis.matchingIds?.includes(p.id))
    : products.filter(p => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q) ||
          (p.seller && p.seller.toLowerCase().includes(q)) ||
          p.tags.some(t => t.toLowerCase().includes(q)) ||
          (p.colors && p.colors.some(c => c.name.toLowerCase().includes(q)))
        );
      });

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-24 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden p-6 space-y-6">
        {/* Header & Close */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-base font-serif font-bold text-zinc-900 dark:text-white">
              AI Smart Search & Discovery
            </h3>
          </div>

          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-amber-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input Bar */}
        <form onSubmit={handleAiSmartSearch} className="relative">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Ask AI: 'Find me a gold necklace for a wedding' or search by brand..."
            className="w-full pl-11 pr-28 py-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white outline-none focus:border-amber-500 shadow-inner"
            autoFocus
          />
          <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />

          {/* Voice & Barcode Buttons */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button
              type="button"
              onClick={handleVoiceSearch}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isListening ? 'bg-rose-500 text-white animate-pulse' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-amber-500'
              }`}
              title="Voice Search"
            >
              <Mic className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleBarcodeScan}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isScanningBarcode ? 'bg-amber-500 text-zinc-950 animate-bounce' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-amber-500'
              }`}
              title="Scan Barcode"
            >
              <QrCode className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Listening / Scanning Overlay Banner */}
        {isListening && (
          <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4" />
              <span>Listening to voice input... speak clearly</span>
            </div>
          </div>
        )}

        {isScanningBarcode && (
          <div className="p-4 rounded-2xl bg-zinc-900 text-amber-400 text-xs font-mono border border-amber-500/30 space-y-2 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto"></div>
            <p>Scanning Barcode Camera Feed... Align QR/Barcode inside frame</p>
          </div>
        )}

        {/* AI Analysis Result Explanation */}
        {isLoadingAi && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-mono flex items-center gap-3">
            <Sparkles className="w-5 h-5 animate-spin" />
            <span>Gemini AI is analyzing luxury catalog recommendations...</span>
          </div>
        )}

        {aiAnalysis?.explanation && (
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider block text-[10px] text-amber-500">Gemini AI Search Analysis</span>
              <p className="mt-0.5">{aiAnalysis.explanation}</p>
            </div>
          </div>
        )}

        {/* Instant Suggestions & Live Matching Items */}
        <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
          <h4 className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Suggested Luxury Matches ({matchingProducts.length})
          </h4>

          {matchingProducts.length === 0 ? (
            <p className="text-xs text-zinc-400 py-4 text-center">Type a query or select a popular tag below</p>
          ) : (
            matchingProducts.slice(0, 5).map(prod => (
              <div
                key={prod.id}
                onClick={() => {
                  setSelectedProduct(prod);
                  setIsSearchOpen(false);
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <img src={prod.images[0]} alt={prod.title} referrerPolicy="no-referrer" className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <span className="text-[10px] font-bold text-amber-500 uppercase">{prod.brand}</span>
                    <h5 className="text-xs font-semibold text-zinc-900 dark:text-white group-hover:text-amber-500">{prod.title}</h5>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white">${prod.price}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Quick Search Tag Shortcuts */}
        <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] text-zinc-500 font-semibold uppercase">Explore All Collections & Styles:</span>
          <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto custom-scrollbar">
            {[
              'Chronograph Watch',
              'Silk Saree',
              'Tuxedo Suit',
              'Noise Cancelling Headphones',
              'Foldable Smartphone',
              'Leather Biker Jacket',
              'Private Oud Perfume',
              'LV Luggage Trolley',
              'Suede Chelsea Boots',
              '8K Mirrorless Camera',
              '22K Gold Bangles',
              'Matte Lipstick',
              'Silk Evening Gown',
              '1000 TC Bedding',
              'Ceremonial Matcha Tea',
              'Velvet Curved Sofa',
              'Diamond Pendant',
              'Leather Briefcase',
            ].map(tag => (
              <button
                key={tag}
                onClick={() => {
                  setQuery(tag);
                  setFilters(prev => ({ ...prev, searchQuery: tag, category: 'all' }));
                  setIsSearchOpen(false);
                }}
                className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-medium hover:border-amber-500 hover:text-amber-500 border border-zinc-200 dark:border-zinc-800 cursor-pointer transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

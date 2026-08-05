import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, X, Send, Bot, User as UserIcon, Mic, Volume2, ShoppingBag } from 'lucide-react';

export const AiConciergeModal: React.FC = () => {
  const { isAiConciergeOpen, setIsAiConciergeOpen, products, setSelectedProduct, addToCart, showToast } = useApp();
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; recommendedProductId?: string }>>([
    {
      sender: 'ai',
      text: 'Greetings! I am your personal Aura Luxe AI Concierge & Stylist. How may I assist your luxury shopping journey today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isAiConciergeOpen) return null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const historyForApi = messages.map(m => ({
        role: m.sender === 'ai' ? 'model' : 'user',
        parts: [{ text: m.text }],
      }));

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, history: historyForApi }),
      });
      const data = await res.json();

      const aiText = data.reply || data.response || "How else may I assist your luxury shopping journey today?";

      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: aiText,
          recommendedProductId: data.recommendedProductId,
        },
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: "I recommend exploring our flagship Chronograph Horology collection." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#050505] text-white rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[600px]">
        {/* Header */}
        <div className="p-4 bg-neutral-900 border-b border-white/10 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div>
              <h3 className="font-sans font-light text-base tracking-tight text-white">VANTAGE <span className="font-serif italic text-amber-400">AI STYLIST</span></h3>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Personalized Concierge Engine</p>
            </div>
          </div>

          <button
            onClick={() => setIsAiConciergeOpen(false)}
            className="p-2 rounded-full bg-white/5 text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto custom-scrollbar space-y-4 text-xs">
          {messages.map((m, idx) => {
            const recProd = m.recommendedProductId ? products.find(p => p.id === m.recommendedProductId) : null;
            return (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className="space-y-2 max-w-[80%]">
                  <div
                    className={`p-3.5 rounded-2xl ${
                      m.sender === 'user'
                        ? 'bg-amber-500 text-black font-semibold rounded-tr-none'
                        : 'bg-neutral-900 text-white/90 border border-white/10 rounded-tl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                  </div>

                  {/* Recommended Product Card attachment */}
                  {recProd && (
                    <div
                      onClick={() => setSelectedProduct(recProd)}
                      className="p-2.5 rounded-2xl bg-neutral-900 border border-amber-500/40 flex items-center gap-3 cursor-pointer hover:border-amber-500"
                    >
                      <img src={recProd.images[0]} alt="p" className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1">
                        <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">{recProd.brand}</span>
                        <h5 className="font-semibold text-white text-[11px] line-clamp-1">{recProd.title}</h5>
                        <span className="font-bold text-xs text-amber-400 font-mono">${recProd.price}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-amber-400 font-mono italic">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>AI is crafting personalized fashion advice...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-[#050505] flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about styling, size recommendations, gift ideas..."
            className="flex-1 px-4 py-2.5 rounded-full bg-neutral-900 border border-white/10 text-xs text-white outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-2.5 rounded-full bg-white text-black font-bold hover:bg-amber-500 cursor-pointer disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

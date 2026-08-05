import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, Info } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-20 md:bottom-8 right-4 z-[9999] flex items-center gap-3 px-5 py-3 rounded-2xl bg-zinc-900/90 dark:bg-white/90 text-white dark:text-zinc-900 backdrop-blur-xl border border-zinc-700/50 dark:border-zinc-200/50 shadow-2xl animate-fade-in text-sm font-medium">
      <CheckCircle className="w-5 h-5 text-amber-400 dark:text-amber-600 shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
};

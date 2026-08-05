import React from 'react';
import { useApp } from '../context/AppContext';
import { Wifi, Battery, Signal, Sparkles, Monitor, Smartphone, Volume2 } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  const { deviceMode, setDeviceMode, deviceModel, setDeviceModel } = useApp();

  if (deviceMode === 'responsive') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-6 px-2 sm:px-6 flex flex-col items-center justify-center font-sans antialiased">
      {/* Top Device Simulator Control Bar */}
      <div className="mb-4 max-w-md w-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-3 flex items-center justify-between text-xs text-zinc-300">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-amber-500" />
          <span className="font-semibold text-white">Cross-Platform Mobile Simulator</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={deviceModel}
            onChange={e => setDeviceModel(e.target.value as any)}
            className="bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-lg px-2 py-1 text-[11px] outline-none"
          >
            <option value="iphone16pro">iPhone 16 Pro Max</option>
            <option value="samsungs24">Samsung Galaxy S24 Ultra</option>
            <option value="pixel9">Google Pixel 9 Pro</option>
          </select>
          <button
            onClick={() => setDeviceMode('responsive')}
            className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 font-medium cursor-pointer"
          >
            Exit Frame
          </button>
        </div>
      </div>

      {/* Realistic Mobile Device Container */}
      <div className="relative mx-auto w-full max-w-[410px] h-[850px] bg-zinc-900 rounded-[55px] p-3 shadow-[0_0_60px_rgba(245,158,11,0.15)] border-[8px] border-zinc-800 ring-1 ring-zinc-700/50 flex flex-col overflow-hidden">
        {/* Dynamic Island / Camera Punch Hole */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-50 w-28 h-7 bg-black rounded-full flex items-center justify-between px-3 shadow-md border border-zinc-800">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-700"></div>
          <div className="flex items-center gap-1.5 text-[9px] text-amber-400 font-mono">
            <Sparkles className="w-3 h-3 animate-spin text-amber-400" />
            <span>Aura AI</span>
          </div>
        </div>

        {/* Status Bar */}
        <div className="w-full h-11 px-6 pt-2 pb-1 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md flex items-center justify-between text-[12px] font-semibold text-zinc-800 dark:text-zinc-200 z-40 shrink-0 border-b border-zinc-200/40 dark:border-zinc-800/40">
          <span>9:41</span>
          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 text-emerald-500" />
          </div>
        </div>

        {/* Simulated App Screen Viewport */}
        <div className="flex-1 w-full overflow-y-auto custom-scrollbar bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col relative">
          {children}
        </div>

        {/* iOS / Android Home Indicator Bar */}
        <div className="w-full h-5 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md flex items-center justify-center shrink-0 border-t border-zinc-200/40 dark:border-zinc-800/40 z-40">
          <div className="w-32 h-1 bg-zinc-400 dark:bg-zinc-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

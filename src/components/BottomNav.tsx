import React from 'react';
import { useAppState } from '../AppState';
import { Package, Map, CheckSquare } from 'lucide-react';

export function BottomNav() {
  const { view, setView, setActiveTrip, setActivePrepTrip } = useAppState();

  const NavBtn = ({ v, l, icon: Icon }: any) => {
    const active = view === v;
    return (
      <button 
        onClick={() => { setView(v); setActiveTrip(null); setActivePrepTrip(null); }}
        className={`flex-1 flex flex-col items-center justify-center p-2 transition-colors ${
          active 
            ? 'text-blue-600 dark:text-blue-400' 
            : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        <Icon size={24} className={active ? 'mb-1' : 'mb-1 opacity-80'} />
        <span className={`text-[10px] font-medium ${active ? 'font-bold' : ''}`}>{l}</span>
      </button>
    );
  };

  return (
    <div className="md:hidden flex items-center bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pb-[env(safe-area-inset-bottom)]">
      <NavBtn v="inventory" l="裝備庫" icon={Package} />
      <NavBtn v="trips" l="行程" icon={Map} />
      <NavBtn v="prep" l="準備模式" icon={CheckSquare} />
    </div>
  );
}

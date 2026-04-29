import React from 'react';
import { useAppState } from '../AppState';
import { Package, Map, CheckSquare, Settings, Sun, Moon } from 'lucide-react';

export function Sidebar() {
  const { view, setView, cats, activeCat, setActiveCat, trips, activeTrip, setActiveTrip, prepTrips, activePrepTrip, setActivePrepTrip, setShowSettings, themeMode, setThemeMode } = useAppState();

  const getActivePrepTrips = () => trips.filter((t: any) => t.prepActive);
  const activePrepTripsList = getActivePrepTrips();

  const NavBtn = ({ v, l, icon: Icon, badge }: any) => {
    const active = view === v;
    return (
      <button 
        onClick={() => { setView(v); setActiveTrip(null); setActivePrepTrip(null); }}
        className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-3 text-sm transition-all ${
          active 
            ? 'bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 font-semibold' 
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
        }`}
      >
        <Icon size={18} className={active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'} />
        <span className="flex-1">{l}</span>
        {badge > 0 && <span className="bg-blue-600 dark:bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{badge}</span>}
      </button>
    );
  };

  const SideItem = ({ label, active, onClick }: any) => (
    <button 
      onClick={onClick}
      className={`w-full text-left px-3 py-1.5 rounded-lg text-sm truncate transition-colors ${
        active 
          ? 'bg-slate-100 dark:bg-white/10 text-blue-600 dark:text-blue-400 font-medium' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
      }`}
    >
      {label}
    </button>
  );

  const SectionLabel = ({ children }: any) => (
    <div className="px-3 pt-4 pb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{children}</div>
  );

  return (
    <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col py-4 flex-shrink-0 transition-colors">
      <div className="px-5 pb-4 mb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="font-bold text-lg text-blue-600 dark:text-blue-400 flex items-center gap-2">
          <div className="bg-blue-600 dark:bg-blue-500 text-white p-1 rounded-lg"><Package size={18} /></div>
          萬能裝備庫
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Universal Gear Hub</div>
      </div>
      
      <div className="px-3 space-y-1">
        <NavBtn v="inventory" l="裝備庫" icon={Package} />
        <NavBtn v="trips" l="行程" icon={Map} />
        <NavBtn v="prep" l="準備模式" icon={CheckSquare} badge={activePrepTripsList.length || 0} />
      </div>

      <div className="flex-1 overflow-y-auto px-3">
        {view === "inventory" && (
          <>
            <SectionLabel>分類</SectionLabel>
            <SideItem label="全部" active={activeCat === "全部"} onClick={() => setActiveCat("全部")} />
            {cats.map((c: string) => <SideItem key={c} label={c} active={activeCat === c} onClick={() => setActiveCat(c)} />)}
          </>
        )}
        {view === "trips" && (
          <>
            <SectionLabel>行程列表</SectionLabel>
            {trips.map((t: any) => <SideItem key={t.id} label={t.name} active={activeTrip === t.id} onClick={() => setActiveTrip(t.id)} />)}
          </>
        )}
        {view === "prep" && (
          <>
            <SectionLabel>進行中行程</SectionLabel>
            {activePrepTripsList.length === 0 && <div className="px-3 py-1 text-xs text-slate-400">尚無啟用行程</div>}
            {activePrepTripsList.map((t: any) => <SideItem key={t.id} label={t.name} active={activePrepTrip === t.id} onClick={() => setActivePrepTrip(t.id)} />)}
          </>
        )}
      </div>

      <div className="mt-auto px-3 pt-4 flex flex-col gap-2">
        <button 
          onClick={() => setShowSettings(true)} 
          className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-xl text-slate-500 dark:text-slate-400 py-2 px-3 text-sm flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Settings size={16} /> 管理分類/標籤/位置
        </button>
      </div>
    </div>
  );
}

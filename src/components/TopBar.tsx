import React from 'react';
import { useAppState } from '../AppState';
import { Search, Plus, Filter, Edit, Settings2, Sun, Moon, Settings } from 'lucide-react';

export function TopBar() {
  const { view, search, setSearch, filterTag, setFilterTag, tags, setShowNewItem, setShowNewTrip, trips, activeTrip, activePrepTrip, setEditTrip, setGearPickerTrip, togglePrepActive, themeMode, setThemeMode, cats, activeCat, setActiveCat, setShowSettings } = useAppState();
  
  const trip = activeTrip ? trips.find((t: any) => t.id === activeTrip) : null;
  const prepTripObj = activePrepTrip ? trips.find((t: any) => t.id === activePrepTrip) : null;

  const titles: any = { 
    inventory: "裝備庫管理", 
    trips: trip ? `行程：${trip.name}` : "行程管理", 
    prep: prepTripObj ? `準備：${prepTripObj.name}` : "準備模式" 
  };

  const TopBarButton = ({ onClick, icon: Icon, label, primary }: any) => (
    <button 
      onClick={onClick} 
      className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
        primary 
          ? 'bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 dark:hover:bg-blue-500/30 hover:bg-blue-600/20' 
          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
      }`}
    >
      {Icon && <Icon size={16} />}
      {label}
    </button>
  );

  return (
    <div className="flex flex-col z-10 relative">
      <div className="px-4 py-3 md:px-6 md:py-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-4 bg-white dark:bg-slate-900 flex-wrap transition-colors">
        <div className="font-bold text-lg text-slate-800 dark:text-slate-100 flex-1 min-w-[120px]">{titles[view] || titles.inventory}</div>
        
        {view === "inventory" && (() => {
          const currentTags = activeCat === "全部" 
            ? Array.from(new Set(Object.values(tags || {}).flat()))
            : (tags[activeCat] || []);
          return (
          <div className="flex gap-2 w-full md:w-auto order-last md:order-none">
            <div className="relative flex-1 md:flex-none">
              <Search size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
              <input 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
                placeholder="搜尋裝備…" 
                className="pl-8 pr-3 py-1.5 w-full md:w-48 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" 
              />
            </div>
            <div className="relative flex-shrink-0">
              <Filter size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
              <select 
                value={filterTag} 
                onChange={e => setFilterTag(e.target.value)} 
                className="pl-8 pr-8 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 appearance-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              >
                <option value="">全部標籤</option>
                {currentTags.map((t: any) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
        );})()}

        {view === "trips" && trip && (
          <div className="flex gap-2">
            <TopBarButton onClick={() => setGearPickerTrip(trip)} icon={Plus} label="新增 / 編輯裝備" primary />
            <TopBarButton onClick={() => setEditTrip(trip)} icon={Edit} label="編輯行程" />
            
            <button 
              onClick={() => togglePrepActive(trip.id)} 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                trip.prepActive 
                  ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400' 
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              <div className={`w-7 h-4 rounded-full relative transition-colors ${trip.prepActive ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                <div className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white transition-transform ${trip.prepActive ? 'translate-x-3' : 'translate-x-0'}`} />
              </div>
              準備模式
            </button>
          </div>
        )}

        {(view === "inventory" || view === "trips") && !trip && (
          <div className="flex gap-2 items-center">
            <TopBarButton 
              onClick={() => { if (view === "inventory") setShowNewItem(true); else if (view === "trips") setShowNewTrip(true); }} 
              icon={Plus} 
              label="新增" 
              primary 
            />
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          <button 
            onClick={() => setShowSettings(true)} 
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-800 flex-shrink-0 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
            aria-label="打開設定"
          >
            <Settings size={18} />
          </button>

          <button 
            onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")} 
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-800 flex-shrink-0 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
            aria-label="切換主題"
          >
            {themeMode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Category Selector */}
      {view === "inventory" && (
        <div className="md:hidden w-full overflow-x-auto scrollbar-hide border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <div className="flex px-4 py-2 gap-2">
            <button 
              onClick={() => setActiveCat("全部")}
              className={`whitespace-nowrap px-3 py-1 rounded-full text-sm font-medium transition-colors ${activeCat === "全部" ? "bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}
            >
              全部
            </button>
            {cats.map((c: string) => (
              <button 
                key={c}
                onClick={() => setActiveCat(c)}
                className={`whitespace-nowrap px-3 py-1 rounded-full text-sm font-medium transition-colors ${activeCat === c ? "bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

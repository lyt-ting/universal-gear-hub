import React, { useState } from 'react';
import { useAppState } from '../AppState';
import { GearCell } from './Inventory';
import { Map, Calendar, Settings } from 'lucide-react';

export function TripList() {
  const { trips, items, setActiveTrip, togglePrepActive } = useAppState();

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5 p-4 md:p-6">
      {trips.map((t: any) => (
        <TripCard 
          key={t.id} 
          trip={t} 
          items={items} 
          onClick={() => setActiveTrip(t.id)} 
          onTogglePrepActive={(e: any) => { e.stopPropagation(); togglePrepActive(t.id); }} 
        />
      ))}
      {trips.length === 0 && (
        <div className="col-span-full mt-12 text-center text-slate-500">還沒有行程</div>
      )}
    </div>
  );
}

function TripCard({ trip: t, items, onClick, onTogglePrepActive }: any) {
  const [hov, setHov] = useState(false);
  const tripItems = items.filter((i: any) => t.items.includes(i.id));

  return (
    <div 
      onMouseEnter={() => setHov(true)} 
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      className={`rounded-2xl overflow-hidden cursor-pointer bg-white dark:bg-slate-800 border transition-all ${
        hov 
          ? 'border-blue-400 dark:border-blue-500 shadow-lg shadow-blue-500/10' 
          : 'border-slate-200 dark:border-slate-700'
      }`}
    >
      <div>
        {t.cover ? (
          <div className="h-32 relative overflow-hidden">
            <img src={t.cover} className={`w-full h-full object-cover transition-transform duration-500 ${hov ? 'scale-105' : 'scale-100'}`} alt="cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            <div className="absolute bottom-3 left-4 text-white">
              <div className="font-bold text-lg drop-shadow-md">{t.name}</div>
              <div className="text-xs text-slate-200 flex items-center gap-2 mt-1">
                {t.date && <><Calendar size={12}/>{t.date}</>}
                {t.dest && <><Map size={12}/>{t.dest}</>}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-20 bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
            <span className="font-bold text-3xl text-blue-600 dark:text-blue-400">{t.name[0]}</span>
          </div>
        )}
        
        <div className="p-4 bg-white dark:bg-slate-800">
          {!t.cover && (
            <div className="mb-3">
              <div className="font-bold text-[15px] mb-1 text-slate-900 dark:text-slate-100">{t.name}</div>
              <div className="text-xs text-slate-500 flex items-center gap-2">
                {t.date && <><Calendar size={12}/>{t.date}</>}
                {t.dest && <><Map size={12}/>{t.dest}</>}
              </div>
            </div>
          )}
          <div className="flex gap-1.5 flex-wrap">
            {tripItems.slice(0,5).map((i: any) => (
              <span key={i.id} className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md px-2 py-0.5 text-[10px] whitespace-nowrap">{i.name}</span>
            ))}
            {tripItems.length > 5 && (
              <span className="bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-md px-2 py-0.5 text-[10px]">+{tripItems.length-5}</span>
            )}
            {tripItems.length === 0 && <span className="text-slate-400 text-xs">尚未選擇物品</span>}
          </div>
        </div>
      </div>
      
      <div className="px-4 pb-4">
        <button 
          onClick={onTogglePrepActive} 
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors w-full justify-center ${
            t.prepActive 
              ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400' 
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
          }`}
        >
          <div className={`w-6 h-3.5 rounded-full relative transition-colors ${t.prepActive ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
            <div className={`absolute top-[2px] left-[2px] w-2.5 h-2.5 rounded-full bg-white transition-transform ${t.prepActive ? 'translate-x-2.5' : 'translate-x-0'}`} />
          </div>
          {t.prepActive ? "準備模式：開啟" : "準備模式：關閉"}
        </button>
      </div>
    </div>
  );
}

export function TripDetailView() {
  const { trips, activeTrip, items } = useAppState();
  const trip = trips.find((t: any) => t.id === activeTrip) || null;
  if (!trip) return null;

  const tripItems = items.filter((i: any) => trip.items.includes(i.id));

  return (
    <div className="p-6">
      {trip.cover ? (
        <div className="h-48 rounded-2xl overflow-hidden mb-6 relative">
          <img src={trip.cover} className="w-full h-full object-cover" alt="cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 text-white">
            <div className="text-sm font-medium flex items-center gap-2 opacity-90 drop-shadow-sm">
              {trip.date && <><Calendar size={14}/>{trip.date}</>}
              {trip.dest && <><Map size={14}/>{trip.dest}</>}
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 flex items-center gap-3 text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-4">
          {trip.date && <><Calendar size={16}/> <span className="text-sm font-medium">{trip.date}</span></>}
          {trip.dest && <><Map size={16}/> <span className="text-sm font-medium">{trip.dest}</span></>}
        </div>
      )}
      
      <div className="flex items-center justify-between mb-4">
        <div className="font-semibold text-slate-700 dark:text-slate-300 text-sm">
          已選裝備 <span className="text-blue-600 dark:text-blue-400">{tripItems.length}</span> 件
        </div>
        <div className="text-xs text-slate-400">點擊上方「＋ 新增 / 編輯裝備」管理</div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
        {tripItems.map((item: any) => <GearCell key={item.id} item={item} onClick={() => {}} />)}
        {tripItems.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            尚未選擇裝備，點擊右上角按鈕開始挑選
          </div>
        )}
      </div>
    </div>
  );
}

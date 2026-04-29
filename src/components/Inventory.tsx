import React, { useState } from 'react';
import { useAppState } from '../AppState';
import { STATUS, STATUS_LABEL } from '../data';

export function InventoryGrid() {
  const { items, activeCat, filterTag, search, setSelected } = useAppState();

  const filtered = items.filter((i: any) =>
    (activeCat === "全部" || i.cat === activeCat) &&
    (!filterTag || i.tags.includes(filterTag)) &&
    (!search || i.name.includes(search) || i.desc.includes(search) || i.cat.includes(search) || i.loc.includes(search))
  );

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 p-6">
      {filtered.map((item: any) => <GearCell key={item.id} item={item} onClick={() => setSelected(item)} />)}
      {filtered.length === 0 && (
        <div className="col-span-full mt-12 flex flex-col items-center justify-center text-slate-400 text-sm">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-2xl">📦</div>
          沒有符合條件的裝備
        </div>
      )}
    </div>
  );
}

export function GearCell({ item, onClick, selected, dim, pendingAdd, pendingRemove }: any) {
  const [hov, setHov] = useState(false);
  const st = STATUS(item.exp);
  
  const statusColorMap: any = {
    normal: 'bg-emerald-500',
    soon: 'bg-orange-500',
    expired: 'bg-red-500'
  };

  let baseStyle = 'bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80';
  
  if (pendingAdd) {
    baseStyle = 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500 dark:border-emerald-500/50';
  } else if (pendingRemove) {
    baseStyle = 'bg-rose-50 dark:bg-rose-900/20 border-rose-300 dark:border-rose-500/30 opacity-70';
  } else if (selected) {
    baseStyle = 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-500/50';
  } else if (hov && !dim) {
    baseStyle = 'bg-white dark:bg-slate-800 border-blue-400 dark:border-blue-500 drop-shadow-md z-10';
  }

  return (
    <div 
      onClick={onClick} 
      onMouseEnter={() => setHov(true)} 
      onMouseLeave={() => setHov(false)}
      className={`aspect-square rounded-2xl p-3 flex flex-col items-center justify-center relative cursor-pointer border transition-all ${baseStyle} ${dim ? 'opacity-40' : (pendingRemove ? 'opacity-70' : 'opacity-100')}`}
    >
      <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${statusColorMap[st]}`} />
      
      {pendingAdd && (
        <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold">＋</div>
      )}
      
      {pendingRemove && (
        <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-rose-400 flex items-center justify-center text-white text-[10px] font-bold">－</div>
      )}

      {!pendingAdd && !pendingRemove && selected && (
        <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold">✓</div>
      )}

      {item.img ? (
        <img src={item.img} className="w-12 h-12 object-contain" alt={item.name} />
      ) : (
        <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-2xl font-bold">
          {item.name[0]}
        </div>
      )}
      <div className="text-xs font-medium text-slate-800 dark:text-slate-200 mt-2 text-center leading-tight line-clamp-2">{item.name}</div>
      <div className="text-[10px] text-slate-500 mt-1 line-clamp-1">{item.loc || '未設定'}</div>
    </div>
  );
}

import React from 'react';
import { useAppState } from '../AppState';
import { STATUS, STATUS_LABEL } from '../data';
import { CheckCircle2, Circle } from 'lucide-react';

export function PrepHome() {
  const { trips, items, prepDone, setActivePrepTrip } = useAppState();
  const prepTrips = trips.filter((t: any) => t.prepActive);

  if (prepTrips.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-slate-400 mt-12 w-full max-w-md mx-auto text-center bg-slate-50 dark:bg-slate-800 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
        <CheckCircle2 size={48} className="mb-4 text-slate-300 dark:text-slate-600" />
        <div className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-2">尚無啟用的行程</div>
        <div className="text-sm">前往「行程」頁面，開啟行程的準備模式開關，即可在這裡集中管理裝備準備狀態。</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4 md:gap-6 p-4 md:p-6">
      {prepTrips.map((trip: any) => {
        const tItems = items.filter((i: any) => trip.items.includes(i.id));
        const done = tItems.filter((i: any) => !!prepDone[`${trip.id}-${i.id}`]);
        const pct = tItems.length ? Math.round((done.length / tItems.length) * 100) : 0;
        
        return (
          <div 
            key={trip.id} 
            onClick={() => setActivePrepTrip(trip.id)}
            className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all"
          >
            {trip.cover && (
              <div className="h-28 relative">
                <img src={trip.cover} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white font-bold text-lg drop-shadow-md">{trip.name}</div>
              </div>
            )}
            <div className="p-5">
              {!trip.cover && <div className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-1">{trip.name}</div>}
              <div className="text-xs text-slate-500 mb-4">{trip.date} · {trip.dest}</div>
              
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ease-out rounded-full ${pct === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                    style={{ width: `${pct}%` }} 
                  />
                </div>
                <span className={`text-xs font-bold ${pct === 100 ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {done.length}/{tItems.length}
                </span>
              </div>
              {pct === 100 && <div className="mt-3 text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-lg inline-block">🎉 全部準備完成！</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function PrepMode() {
  const { trips, items, activePrepTrip, getPrepKey, setPrepKey } = useAppState();
  const trip = trips.find((t: any) => t.id === activePrepTrip) || null;
  if (!trip) return null;

  const tripItems = items.filter((i: any) => trip.items.includes(i.id));
  const done = tripItems.filter((i: any) => getPrepKey(trip.id, i.id));
  const pct = tripItems.length ? Math.round((done.length / tripItems.length) * 100) : 0;

  const statusColorMap: any = {
    normal: 'text-emerald-500 border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10',
    soon: 'text-orange-500 border-orange-500 bg-orange-50 dark:bg-orange-500/10',
    expired: 'text-red-500 border-red-500 bg-red-50 dark:bg-red-500/10'
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {trip.cover && (
        <div className="h-36 rounded-2xl overflow-hidden mb-6 relative shadow-sm">
          <img src={trip.cover} className="w-full h-full object-cover" alt="cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-4 left-5 text-white">
            <div className="font-bold text-2xl drop-shadow-md mb-1">{trip.name}</div>
            <div className="text-sm opacity-90">{trip.date} · {trip.dest}</div>
          </div>
        </div>
      )}
      
      {/* Progress Bar Header */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 mb-6 flex flex-col md:flex-row md:items-center gap-4 shadow-sm">
        <div className="md:w-32 flex-shrink-0">
          <div className={`text-2xl font-bold ${pct === 100 ? 'text-emerald-500' : 'text-blue-600 dark:text-blue-400'}`}>{pct}%</div>
          <div className="text-xs text-slate-500 font-medium tracking-wide uppercase">
            {done.length} of {tripItems.length} 已準備
          </div>
        </div>
        <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-700 ease-out ${pct === 100 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-gradient-to-r from-blue-500 to-indigo-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]'}`}
            style={{ width: `${pct}%` }} 
          />
        </div>
        {pct === 100 && <div className="text-2xl animate-bounce">🎉</div>}
      </div>

      {tripItems.length === 0 && (
        <div className="text-center p-12 text-slate-500 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          請先在行程中選擇物品
        </div>
      )}

      <div className="flex flex-col gap-3">
        {tripItems.map((item: any) => {
          const isDone = getPrepKey(trip.id, item.id);
          const st = STATUS(item.exp);
          
          return (
            <div 
              key={item.id} 
              onClick={() => setPrepKey(trip.id, item.id, !isDone)}
              className={`bg-white dark:bg-slate-800 border rounded-xl p-3 flex items-center gap-4 cursor-pointer transition-all duration-300 hover:shadow-md ${
                isDone 
                  ? 'border-transparent opacity-60 bg-emerald-50/50 dark:bg-emerald-900/10' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500'
              }`}
            >
              <button className="flex-shrink-0 transition-transform hover:scale-110 focus:outline-none">
                {isDone ? (
                  <CheckCircle2 className="text-emerald-500 relative z-10" size={28} />
                ) : (
                  <Circle className="text-slate-300 dark:text-slate-600 hover:text-blue-400 transition-colors" size={28} />
                )}
              </button>
              
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${isDone ? 'grayscale opacity-80 bg-slate-100 dark:bg-slate-800' : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'}`}>
                {item.img ? <img src={item.img} className="w-10 h-10 object-contain drop-shadow-sm" alt={item.name}/> : <span className="font-bold text-xl">{item.name[0]}</span>}
              </div>
              
              <div className="flex-1 min-w-0 py-1">
                <div className={`font-medium text-[15px] truncate transition-all ${isDone ? 'line-through text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
                  {item.name}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 flex gap-3 truncate">
                  <span className="flex items-center gap-1">📍 {item.loc || "未設定位置"}</span>
                  <span className="text-slate-400">|</span>
                  <span className="text-slate-400">{item.cat}</span>
                </div>
                
                {item.exp && !isDone && (
                  <div className="mt-1.5 flex align-center">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full border border-current font-medium ${statusColorMap[st]}`}>
                      效期: {item.exp} ({STATUS_LABEL[st]})
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

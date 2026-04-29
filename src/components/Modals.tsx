import React, { useRef, useState } from 'react';
import { useAppState } from '../AppState';
import { STATUS, STATUS_LABEL } from '../data';
import { GearCell } from './Inventory';
import { X } from 'lucide-react';

export function Modal({ children, onClose, title, wide }: any) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl flex flex-col overflow-hidden max-h-[90vh] w-full ${wide ? 'max-w-[500px]' : 'max-w-[400px]'} animate-in slide-in-from-bottom-4 duration-300`}>
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <span className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</span>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto flex-1 p-6 flex flex-col gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ItemDetail() {
  const { selected, setSelected, setEditItem, deleteItem } = useAppState();
  if (!selected) return null;
  const item = selected;
  const st = STATUS(item.exp);

  const statusColorMap: any = {
    normal: 'text-emerald-600 dark:text-emerald-400',
    soon: 'text-orange-600 dark:text-orange-400',
    expired: 'text-red-600 dark:text-red-400'
  };

  return (
    <Modal onClose={() => setSelected(null)} title={item.name}>
      <div className="flex-1 overflow-y-auto p-2 space-y-6">
        <div className="flex justify-center">
          {item.img ? (
            <img src={item.img} className="w-full max-w-[200px] h-40 object-contain rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2 border border-slate-100 dark:border-slate-800" alt={item.name} />
          ) : (
            <div className="w-32 h-32 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-6xl text-blue-300 dark:text-blue-500/50 font-bold border border-blue-100 dark:border-blue-500/20">
              {item.name[0]}
            </div>
          )}
        </div>

        <div className="space-y-4 text-sm bg-slate-50/50 dark:bg-slate-800/20 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800/50 pb-3">
            <span className="text-slate-500 shrink-0">分類</span>
            <span className="text-slate-800 dark:text-slate-200 text-right font-medium">{item.cat}</span>
          </div>
          <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800/50 pb-3">
            <span className="text-slate-500 shrink-0">位置</span>
            <span className="text-slate-800 dark:text-slate-200 text-right font-medium">{item.loc || '未設定'}</span>
          </div>
          <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800/50 pb-3">
            <span className="text-slate-500 shrink-0">描述</span>
            <span className="text-slate-800 dark:text-slate-200 text-right">{item.desc || '無'}</span>
          </div>
          {item.exp && (
            <div className="flex justify-between items-start pt-1">
              <span className="text-slate-500 shrink-0">效期</span>
              <span className={`font-semibold ${statusColorMap[st]}`}>{item.exp} ({STATUS_LABEL[st]})</span>
            </div>
          )}
        </div>

        {item.tags.length > 0 && (
          <div>
            <div className="text-xs text-slate-500 mb-2 font-bold uppercase tracking-wider">標籤</div>
            <div className="flex gap-2 flex-wrap">
              {item.tags.map((t: string) => (
                <span key={t} className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 shadow-sm">{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 flex flex-col sm:flex-row gap-3">
        <button onClick={() => deleteItem(item.id)} className="flex-1 bg-white dark:bg-slate-800 text-red-500 border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl py-2.5 text-sm font-medium transition-colors sm:order-1 order-2">刪除裝備</button>
        <button onClick={() => setEditItem(selected)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-sm font-medium transition-colors shadow-sm shadow-blue-600/20 sm:order-2 order-1">編輯裝備</button>
      </div>
    </Modal>
  );
}

export function ItemForm() {
  const { editItem, cats, locs, tags, saveItem, setEditItem, setShowNewItem } = useAppState();
  const init = editItem || { name: "", desc: "", cat: cats[0] || "", loc: "", tags: [], exp: "", img: null };
  const [it, setIt] = useState({ ...init, tags: [...(init.tags || [])] });
  const fileRef = useRef<any>();

  const toggleTag = (t: string) => setIt((p: any) => ({ ...p, tags: p.tags.includes(t) ? p.tags.filter((x: string) => x !== t) : [...p.tags, t] }));
  const handleImg = (e: any) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => setIt((p: any) => ({ ...p, img: ev.target?.result })); r.readAsDataURL(f); };
  
  const onClose = () => { setEditItem(null); setShowNewItem(false); };

  const FLabel = ({ children }: any) => <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">{children}</label>;
  const inputClass = "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors";

  return (
    <Modal onClose={onClose} title={it.id ? "編輯裝備" : "新增裝備"}>
      <div><FLabel>名稱</FLabel><input value={it.name} onChange={e => setIt((p: any) => ({ ...p, name: e.target.value }))} placeholder="裝備名稱" className={inputClass} autoFocus /></div>
      <div><FLabel>描述</FLabel><input value={it.desc} onChange={e => setIt((p: any) => ({ ...p, desc: e.target.value }))} placeholder="詳細說明" className={inputClass} /></div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <FLabel>分類</FLabel>
          <select 
            value={it.cat} 
            onChange={e => {
              const newCat = e.target.value;
              setIt((p: any) => ({
                ...p,
                cat: newCat,
                tags: p.tags.filter((t: string) => (tags[newCat] || []).includes(t))
              }));
            }} 
            className={inputClass}
          >
            {cats.map((c: string) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <FLabel>存放位置</FLabel>
          <select value={it.loc} onChange={e => setIt((p: any) => ({ ...p, loc: e.target.value }))} className={inputClass}>
            <option value="">未設定</option>
            {locs.map((l: string) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>
      
      <div><FLabel>效期</FLabel><input type="date" value={it.exp} onChange={e => setIt((p: any) => ({ ...p, exp: e.target.value }))} className={inputClass} /></div>
      
      <div>
        <FLabel>標籤 ({it.cat || '無分類'})</FLabel>
        <div className="flex gap-2 flex-wrap">
          {(!it.cat || !(tags[it.cat]) || tags[it.cat].length === 0) && (
            <div className="text-xs text-slate-400">目前分類尚未有標籤</div>
          )}
          {(tags[it.cat] || []).map((t: string) => (
            <button 
              key={t} 
              onClick={() => toggleTag(t)} 
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors border ${it.tags.includes(t) ? 'bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30 font-medium' : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <FLabel>圖片</FLabel>
        <div className="flex items-center gap-4">
          <button onClick={() => fileRef.current.click()} className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">上傳圖片</button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImg} />
          {it.img && <img src={it.img} className="w-12 h-12 object-contain rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1" alt="preview" />}
        </div>
      </div>

      <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl py-2.5 text-sm font-medium transition-colors">取消</button>
        <button onClick={() => saveItem(it)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-sm font-medium transition-colors shadow-sm shadow-blue-500/20">儲存</button>
      </div>
    </Modal>
  );
}

export function TripForm() {
  const { editTrip, saveTrip, setEditTrip, setShowNewTrip } = useAppState();
  const init = editTrip || null;
  const fileRef = useRef<any>();
  const [t, setT] = useState(init || { name: "", date: "", dest: "", items: [], cover: null, prepActive: false });
  
  const handleCover = (e: any) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => setT((p: any) => ({ ...p, cover: ev.target?.result })); r.readAsDataURL(f); };
  const onClose = () => { setShowNewTrip(false); setEditTrip(null); };

  const FLabel = ({ children }: any) => <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">{children}</label>;
  const inputClass = "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors";

  return (
    <Modal onClose={onClose} title={init ? "編輯行程" : "新增行程"}>
      <div><FLabel>行程名稱</FLabel><input value={t.name} onChange={e => setT((p: any) => ({ ...p, name: e.target.value }))} placeholder="例：阿里山露營" className={inputClass} autoFocus /></div>
      <div><FLabel>日期</FLabel><input type="date" value={t.date} onChange={e => setT((p: any) => ({ ...p, date: e.target.value }))} className={inputClass} /></div>
      <div><FLabel>目的地說明</FLabel><input value={t.dest} onChange={e => setT((p: any) => ({ ...p, dest: e.target.value }))} placeholder="目的地描述" className={inputClass} /></div>
      
      <div>
        <FLabel>封面背景圖</FLabel>
        {t.cover ? (
          <div className="relative rounded-xl overflow-hidden h-32 border border-slate-200 dark:border-slate-800 group">
            <img src={t.cover} className="w-full h-full object-cover" alt="cover" />
            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={() => setT((p: any) => ({ ...p, cover: null }))} 
                className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium shadow-lg hover:bg-red-600 transition-colors"
              >
                移除圖片
              </button>
            </div>
          </div>
        ) : (
          <div>
            <button onClick={() => fileRef.current.click()} className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">選擇圖片</button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleCover} />
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl py-2.5 text-sm font-medium transition-colors">取消</button>
        <button onClick={() => saveTrip(t)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-sm font-medium transition-colors shadow-sm shadow-blue-500/20">儲存</button>
      </div>
    </Modal>
  );
}

export function GearPicker() {
  const { gearPickerTrip: trip, trips, items, cats, tags, saveTrip, setGearPickerTrip } = useAppState();
  
  const [tempItems, setTempItems] = useState(trip?.items || []);
  const [search, setSearch] = useState("");
  const [catF, setCatF] = useState("全部");
  const [tagF, setTagF] = useState("");
  const onClose = () => setGearPickerTrip(null);

  const filtered = items.filter((i: any) =>
    (catF === "全部" || i.cat === catF) &&
    (!tagF || i.tags.includes(tagF)) &&
    (!search || i.name.includes(search) || i.desc.includes(search) || i.cat.includes(search) || i.loc.includes(search))
  );
  
  const selCount = tempItems.length;

  const currentTags = catF === "全部" 
    ? Array.from(new Set(Object.values(tags || {}).flat()))
    : (tags[catF] || []);

  const onToggle = (itemId: number) => {
    setTempItems((prev: number[]) => 
      prev.includes(itemId) ? prev.filter(i => i !== itemId) : [...prev, itemId]
    );
  };

  const handleComplete = () => {
    saveTrip({ ...trip, items: tempItems });
    onClose();
  };

  return (
    <Modal onClose={onClose} title="管理行程裝備" wide>
      <div className="bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 p-3 rounded-xl mb-4 border border-blue-100 dark:border-blue-500/20 text-sm font-medium flex justify-between items-center">
        <span>編輯：{trip.name}</span>
        <span className="bg-white dark:bg-slate-800 px-2.5 py-0.5 rounded-md text-xs">已選 {selCount} 件</span>
      </div>

      <div className="flex gap-2 flex-wrap mb-4 bg-slate-50 dark:bg-slate-800/50 p-2 border border-slate-100 dark:border-slate-800 rounded-xl">
        <input 
          value={search} onChange={e => setSearch(e.target.value)} 
          placeholder="搜尋裝備…" 
          className="flex-1 min-w-[140px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500" 
        />
        <select value={catF} onChange={e => setCatF(e.target.value)} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 px-3 py-1.5 text-sm outline-none focus:border-blue-500">
          <option>全部</option>
          {cats.map((c: string) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={tagF} onChange={e => setTagF(e.target.value)} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 px-3 py-1.5 text-sm outline-none focus:border-blue-500">
          <option value="">全部標籤</option>
          {currentTags.map((t: any) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 p-4 min-h-[300px]">
        {filtered.length === 0 && <div className="text-center text-slate-400 mt-12 text-sm">找不到符合的裝備</div>}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-3">
          {filtered.map((item: any) => {
            const isOriginal = trip.items.includes(item.id);
            const isSelected = tempItems.includes(item.id);
            const isPendingAdd = !isOriginal && isSelected;
            const isPendingRemove = isOriginal && !isSelected;

            return (
              <GearCell 
                key={item.id} 
                item={item} 
                selected={isSelected} 
                pendingAdd={isPendingAdd}
                pendingRemove={isPendingRemove}
                onClick={() => onToggle(item.id)} 
              />
            );
          })}
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
        <button onClick={handleComplete} className="px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-sm font-medium transition-colors shadow-sm shadow-blue-500/20">完成</button>
      </div>
    </Modal>
  );
}

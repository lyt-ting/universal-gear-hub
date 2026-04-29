import React, { useState } from 'react';
import { useAppState } from '../AppState';
import { Modal } from './Modals';

export function SettingsModal() {
  const { cats, setCats, locs, setLocs, tags, setTags, setItems, setShowSettings } = useAppState();
  const [tab, setTab] = useState("cats");
  
  const tabs = [
    { id: 'cats', label: '分類' },
    { id: 'tags', label: '標籤' },
    { id: 'locs', label: '位置' }
  ];

  return (
    <Modal onClose={() => setShowSettings(false)} title="清單管理" wide>
      <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
        {tabs.map(t => (
          <button 
            key={t.id} 
            onClick={() => setTab(t.id)} 
            className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-all ${
              tab === t.id 
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="min-h-[300px]">
        {tab === "cats" && (
          <ListEditor 
            label="分類" 
            list={cats} 
            setList={setCats} 
            onDelete={(n: string) => {
              setItems((p: any) => p.map((it: any) => it.cat === n ? { ...it, cat: "" } : it));
              setCats((p: any) => p.filter((c: string) => c !== n));
              setTags((p: any) => {
                const newP = { ...p };
                delete newP[n];
                return newP;
              });
            }}
            onEdit={(oldVal: string, newVal: string) => {
              setItems((p: any) => p.map((it: any) => it.cat === oldVal ? { ...it, cat: newVal } : it));
              setCats((p: any) => p.map((c: string) => c === oldVal ? newVal : c));
              setTags((p: any) => {
                const newP = { ...p, [newVal]: p[oldVal] || [] };
                delete newP[oldVal];
                return newP;
              });
            }}
          />
        )}
        {tab === "tags" && (
          <TagEditor 
            cats={cats} 
            tags={tags} 
            setTags={setTags} 
            setItems={setItems} 
          />
        )}
        {tab === "locs" && (
          <ListEditor 
            label="位置" 
            list={locs} 
            setList={setLocs} 
            onDelete={(n: string) => {
              setItems((p: any) => p.map((it: any) => it.loc === n ? { ...it, loc: "" } : it));
              setLocs((p: any) => p.filter((l: string) => l !== n));
            }} 
            onEdit={(oldVal: string, newVal: string) => {
              setItems((p: any) => p.map((it: any) => it.loc === oldVal ? { ...it, loc: newVal } : it));
              setLocs((p: any) => p.map((l: string) => l === oldVal ? newVal : l));
            }}
          />
        )}
      </div>
    </Modal>
  );
}

function TagEditor({ cats, tags, setTags, setItems }: any) {
  const [selectedCat, setSelectedCat] = useState(cats[0] || "");
  
  if (!selectedCat) return <div className="text-slate-400 text-sm text-center py-12 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">請先新增分類</div>;

  const currentTags = tags[selectedCat] || [];
  
  const setListForCategory = (setter: any) => {
    setTags((prev: any) => {
      const newList = typeof setter === 'function' ? setter(prev[selectedCat] || []) : setter;
      return { ...prev, [selectedCat]: newList };
    });
  };

  const onDelete = (n: string) => {
    setItems((p: any) => p.map((it: any) => {
      if (it.cat === selectedCat) {
        return { ...it, tags: it.tags.filter((t: string) => t !== n) };
      }
      return it;
    }));
    setTags((prev: any) => ({ ...prev, [selectedCat]: (prev[selectedCat] || []).filter((t: string) => t !== n) }));
  };

  const onEdit = (oldVal: string, newVal: string) => {
    setItems((p: any) => p.map((it: any) => {
      if (it.cat === selectedCat && it.tags.includes(oldVal)) {
        return { ...it, tags: it.tags.map((t: string) => t === oldVal ? newVal : t) };
      }
      return it;
    }));
    setTags((prev: any) => ({
      ...prev,
      [selectedCat]: (prev[selectedCat] || []).map((t: string) => t === oldVal ? newVal : t)
    }));
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">選擇分類以編輯其標籤</label>
        <select 
          value={selectedCat} 
          onChange={e => setSelectedCat(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 flex-1 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
        >
          {cats.map((c: string) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="flex-1 min-h-[200px]">
        <ListEditor 
          label={`${selectedCat} 的標籤`} 
          list={currentTags} 
          setList={setListForCategory} 
          onDelete={onDelete}
          onEdit={onEdit}
        />
      </div>
    </div>
  );
}

function ListEditor({ label, list, setList, onDelete, onEdit }: any) {
  const [input, setInput] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [editVal, setEditVal] = useState("");

  const add = () => { 
    const v = input.trim(); 
    if (!v || list.includes(v)) return; 
    setList((p: any) => [...p, v]); 
    setInput(""); 
  };
  
  const saveEdit = () => { 
    const v = editVal.trim(); 
    if (!v || list.includes(v)) { setEditing(null); return; } 
    if (onEdit) {
      onEdit(editing, v);
    } else {
      setList((p: any) => p.map((x: string) => x === editing ? v : x)); 
    }
    setEditing(null); 
  };

  const inputClass = "bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 flex-1 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors";

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-2 mb-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-2 rounded-xl">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder={`輸入新${label}名稱…`} 
          className={inputClass}
          onKeyDown={e => e.key === "Enter" && add()} 
        />
        <button 
          onClick={add} 
          className="bg-blue-600 hover:bg-blue-700 text-white border-0 rounded-xl px-5 py-2 text-sm font-medium transition-colors shadow-sm shadow-blue-500/20"
        >
          新增
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {list.map((item: string) => (
          <div key={item} className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 pl-4 transition-colors hover:border-slate-300 dark:hover:border-slate-600">
            {editing === item ? (
              <>
                <input 
                  value={editVal} 
                  onChange={e => setEditVal(e.target.value)} 
                  onKeyDown={e => e.key === "Enter" && saveEdit()} 
                  className={inputClass} 
                  autoFocus 
                />
                <div className="flex gap-1.5 pr-2">
                  <button onClick={saveEdit} className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors">確認</button>
                  <button onClick={() => setEditing(null)} className="text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors">取消</button>
                </div>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-slate-700 dark:text-slate-200 font-medium">{item}</span>
                <div className="flex gap-1.5 pr-2">
                  <button onClick={() => { setEditing(item); setEditVal(item); }} className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors">編輯</button>
                  <button onClick={() => onDelete(item)} className="text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors">刪除</button>
                </div>
              </>
            )}
          </div>
        ))}
        {list.length === 0 && <div className="text-slate-400 text-sm text-center py-12 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">尚無{label}</div>}
      </div>
    </div>
  );
}

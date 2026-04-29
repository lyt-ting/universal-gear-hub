import React, { createContext, useContext, useState, useRef } from 'react';
import { INIT_ITEMS, INIT_TRIPS, INIT_CATS, INIT_LOCS, INIT_TAGS } from './data';

const AppContext = createContext<any>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [themeMode, setThemeMode] = useState("dark");
  const [view, setView] = useState("inventory");
  const [items, setItems] = useState(INIT_ITEMS);
  const [trips, setTrips] = useState(INIT_TRIPS);
  const [cats, setCats] = useState(INIT_CATS);
  const [locs, setLocs] = useState(INIT_LOCS);
  const [tags, setTags] = useState<Record<string, string[]>>(INIT_TAGS);
  const [activeCat, setActiveCat] = useState("全部");
  const [selected, setSelected] = useState<any>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [activeTrip, setActiveTrip] = useState<number | null>(null);
  const [activePrepTrip, setActivePrepTrip] = useState<number | null>(null);
  const [prepDone, setPrepDone] = useState<Record<string, boolean>>({});
  const [showNewItem, setShowNewItem] = useState(false);
  const [showNewTrip, setShowNewTrip] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [editTrip, setEditTrip] = useState<any>(null);
  const [gearPickerTrip, setGearPickerTrip] = useState<any>(null);
  const [filterTag, setFilterTag] = useState("");
  const [search, setSearch] = useState("");
  const nextId = useRef(100);

  const saveItem = (it: any) => {
    if (it.id) setItems((p: any) => p.map((x: any) => x.id === it.id ? it : x));
    else { it.id = nextId.current++; setItems((p: any) => [...p, it]); }
    setEditItem(null); setShowNewItem(false);
  };
  const deleteItem = (id: number) => { setItems((p: any) => p.filter((x: any) => x.id !== id)); setSelected(null); setEditItem(null); };
  const saveTrip = (t: any) => {
    if (t.id) setTrips((p: any) => p.map((x: any) => x.id === t.id ? t : x));
    else { t.id = nextId.current++; setTrips((p: any) => [...p, t]); }
    setShowNewTrip(false); setEditTrip(null);
  };
  const toggleTripItem = (tripId: number, itemId: number) => {
    setTrips((p: any) => p.map((t: any) => {
      if (t.id !== tripId) return t;
      const has = t.items.includes(itemId);
      return { ...t, items: has ? t.items.filter((i: any) => i !== itemId) : [...t.items, itemId] };
    }));
  };
  const togglePrepActive = (tripId: number) => {
    setTrips((p: any) => p.map((t: any) => t.id === tripId ? { ...t, prepActive: !t.prepActive } : t));
  };
  const setPrepKey = (tripId: number, itemId: number, val: boolean) => {
    setPrepDone(p => ({ ...p, [`${tripId}-${itemId}`]: val }));
  };
  const getPrepKey = (tripId: number, itemId: number) => { return !!prepDone[`${tripId}-${itemId}`]; };

  return (
    <AppContext.Provider value={{
      themeMode, setThemeMode, view, setView, items, setItems, trips, setTrips, cats, setCats, locs, setLocs, tags, setTags,
      activeCat, setActiveCat, selected, setSelected, editItem, setEditItem, activeTrip, setActiveTrip, activePrepTrip, setActivePrepTrip,
      prepDone, setPrepDone, showNewItem, setShowNewItem, showNewTrip, setShowNewTrip, showSettings, setShowSettings, editTrip, setEditTrip,
      gearPickerTrip, setGearPickerTrip, filterTag, setFilterTag, search, setSearch,
      saveItem, deleteItem, saveTrip, toggleTripItem, togglePrepActive, setPrepKey, getPrepKey
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppState = () => useContext(AppContext);

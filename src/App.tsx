import React, { useEffect } from 'react';
import { AppProvider, useAppState } from './AppState';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { InventoryGrid } from './components/Inventory';
import { TripList, TripDetailView } from './components/Trips';
import { PrepHome, PrepMode } from './components/Prep';
import { ItemDetail, ItemForm, TripForm, GearPicker } from './components/Modals';
import { SettingsModal } from './components/Settings';
import { BottomNav } from './components/BottomNav';

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}

function AppLayout() {
  const { themeMode, view, activeTrip, activePrepTrip, selected, editItem, showNewItem, showNewTrip, editTrip, gearPickerTrip, showSettings } = useAppState();

  useEffect(() => {
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode]);

  return (
    <div className={`h-[100dvh] w-full flex overflow-hidden font-sans text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 transition-colors selection:bg-blue-200 selection:text-blue-900 dark:selection:bg-blue-500/30 dark:selection:text-blue-100`}>
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <TopBar />
        
        <div className="flex-1 overflow-y-auto">
          {view === "inventory" && <InventoryGrid />}
          {view === "trips" && !activeTrip && <TripList />}
          {view === "trips" && activeTrip && <TripDetailView />}
          {view === "prep" && !activePrepTrip && <PrepHome />}
          {view === "prep" && activePrepTrip && <PrepMode />}
        </div>
        
        <BottomNav />
      </div>

      {selected && !editItem && <ItemDetail />}
      {(editItem || showNewItem) && <ItemForm />}
      {(showNewTrip || editTrip) && <TripForm />}
      {gearPickerTrip && <GearPicker />}
      {showSettings && <SettingsModal />}
    </div>
  );
}

import { create } from 'zustand';

interface AppState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterDiet: string;
  setFilterDiet: (diet: string) => void;
  filterPeriod: string;
  setFilterPeriod: (period: string) => void;
  filterHabitat: string;
  setFilterHabitat: (habitat: string) => void;
  isMuted: boolean;
  toggleMute: () => void;
}

export const useStore = create<AppState>((set) => ({
  searchQuery: '',
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  filterDiet: 'all',
  setFilterDiet: (filterDiet) => set({ filterDiet }),
  filterPeriod: 'all',
  setFilterPeriod: (filterPeriod) => set({ filterPeriod }),
  filterHabitat: 'all',
  setFilterHabitat: (filterHabitat) => set({ filterHabitat }),
  isMuted: false,
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}));

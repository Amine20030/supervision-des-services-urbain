import { create } from 'zustand';
import { Location } from '../types';

interface UIState {
  reportLocation: Location | null;
  setReportLocation: (loc: Location | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  reportLocation: null,
  setReportLocation: (loc) => set({ reportLocation: loc }),
  selectedCategory: null,
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
}));

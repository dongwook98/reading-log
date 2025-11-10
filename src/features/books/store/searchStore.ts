import { create } from 'zustand';

interface SearchState {
  searchInput: string;
  setSearchInput: (value: string) => void;
  resetSearchInput: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  searchInput: '',
  setSearchInput: (value: string) => set({ searchInput: value }),
  resetSearchInput: () => set({ searchInput: '' }),
}));

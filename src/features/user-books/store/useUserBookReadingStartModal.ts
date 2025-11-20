import { create } from 'zustand';

import type { UserBook } from '../types';

interface useUserBookReadingStartModalState {
  selectedBook: UserBook | null;
  isOpen: boolean;
  open: (book: UserBook) => void;
  close: () => void;
}

export const useUserBookReadingStartModal =
  create<useUserBookReadingStartModalState>((set) => ({
    selectedBook: null,
    isOpen: false,
    open: (book) => set({ selectedBook: book, isOpen: true }),
    close: () => set({ selectedBook: null, isOpen: false }),
  }));

import { create } from 'zustand';
import type { UserBook } from '@/features/user-books/types';

interface UpdateUserBookModalState {
  selectedUserBook: UserBook | null;
  isOpen: boolean;
  openModal: (userBook: UserBook) => void;
  closeModal: () => void;
  setSelectedUserBook: (userBook: UserBook | null) => void;
}

export const useUpdateUserBookModal = create<UpdateUserBookModalState>(
  (set) => ({
    selectedUserBook: null,
    isOpen: false,
    openModal: (userBook) => set({ selectedUserBook: userBook, isOpen: true }),
    closeModal: () => set({ selectedUserBook: null, isOpen: false }),
    setSelectedUserBook: (userBook) => set({ selectedUserBook: userBook }),
  })
);

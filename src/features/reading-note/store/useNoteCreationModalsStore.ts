import type { UserBook } from '@/features/user-books/types';
import { create } from 'zustand';

interface NoteCreationModalsState {
  // 모달 상태
  isBookSelectModalOpen: boolean;
  isCreateNoteModalOpen: boolean;

  // 선택한 책
  selectedBook: UserBook | null;

  // 모달 열기/닫기 액션
  openBookSelectModal: () => void;
  closeBookSelectModal: () => void;
  openCreateNoteModal: (book: UserBook) => void;
  closeCreateNoteModal: () => void;
}

export const useNoteCreationModalsStore = create<NoteCreationModalsState>(
  (set) => ({
    // 초기 상태
    isBookSelectModalOpen: false,
    isCreateNoteModalOpen: false,
    selectedBook: null,

    // 도서 선택 모달 열기 함수
    openBookSelectModal: () => set({ isBookSelectModalOpen: true }),
    // 노트 작성 모달 열면서 selectedBook 상태 세팅 함수
    openCreateNoteModal: (book: UserBook) =>
      set({ selectedBook: book, isCreateNoteModalOpen: true }),

    // 모달 닫기
    closeBookSelectModal: () => set({ isBookSelectModalOpen: false }),
    closeCreateNoteModal: () =>
      set({ isCreateNoteModalOpen: false, selectedBook: null }),
  })
);

import { create } from 'zustand';

interface NoteCreationState {
  // 모달 상태
  isBookSelectOpen: boolean;
  isNoteOpen: boolean;

  // 선택한 책
  selectedIsbn13: string | null;

  // 모달 열기/닫기 액션
  openBookSelect: () => void;
  closeBookSelect: () => void;
  openNote: (isbn13: string) => void;
  closeNote: () => void;
}

export const useNoteCreationStore = create<NoteCreationState>((set) => ({
  // 초기 상태
  isBookSelectOpen: false,
  isNoteOpen: false,
  selectedIsbn13: null,

  // 모달 열기
  openBookSelect: () => set({ isBookSelectOpen: true }),
  openNote: (isbn13: string) =>
    set({ selectedIsbn13: isbn13, isNoteOpen: true }),

  // 모달 닫기
  closeBookSelect: () => set({ isBookSelectOpen: false }),
  closeNote: () => set({ isNoteOpen: false, selectedIsbn13: null }),
}));

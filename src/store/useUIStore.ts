import { create } from 'zustand';

type AlertState = {
  open: boolean;
  message: string;
  highlight?: string; // 강조할 텍스트
};

type ConfirmState = {
  open: boolean;
  message: string;
  onConfirm?: () => void;
};

type ToastState = {
  open: boolean;
  message: string;
  type?: 'success' | 'error' | 'info';
};

type ModalType = 'signInOpen' | 'signUpOpen' | null;

interface UIState {
  alert: AlertState;
  showAlert: (message: string, highlight?: string) => void;

  confirm: ConfirmState;
  showConfirm: (message: string, onConfirm: () => void) => void;

  toast: ToastState;
  showToast: (message: string, type?: ToastState['type']) => void;

  modalType: ModalType;
  openModal: (type: ModalType) => void;
  closeModal: () => void;

  closeAll: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  alert: { open: false, message: '', highlight: undefined },
  showAlert: (message, highlight) =>
    set({ alert: { open: true, message, highlight } }),

  confirm: { open: false, message: '' },
  showConfirm: (message, onConfirm) =>
    set({ confirm: { open: true, message, onConfirm } }),

  toast: { open: false, message: '', type: 'info' },
  showToast: (message, type = 'info') =>
    set({ toast: { open: true, message, type } }),

  modalType: null,
  openModal: (type: ModalType) => set({ modalType: type }),
  closeModal: () => set({ modalType: null }),

  closeAll: () =>
    set({
      alert: { open: false, message: '' },
      confirm: { open: false, message: '' },
      toast: { open: false, message: '', type: 'info' },
    }),
}));

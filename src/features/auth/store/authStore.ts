import { create } from 'zustand';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabaseClient';

interface AuthState {
  session: Session | null;
  userId: string | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;

  // Actions
  signInAuthState: (session: Session | null) => void;
  signOutAuthState: () => void;
  setAuthLoading: (isLoading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  userId: null,
  isAuthenticated: false,
  isAuthLoading: true,

  signInAuthState: (session) =>
    set({
      session,
      userId: session?.user.id ?? null,
      isAuthenticated: !!session?.user,
      isAuthLoading: false,
    }),
  signOutAuthState: () =>
    set({
      session: null,
      userId: null,
      isAuthenticated: false,
      isAuthLoading: false,
    }),
  setAuthLoading: (isLoading) => set({ isAuthLoading: isLoading }),
}));

// ✅ 앱 시작 시 세션 복원 및 초기화
export const initializeAuthStore = async () => {
  const { signInAuthState, setAuthLoading } = useAuthStore.getState();

  setAuthLoading(true);
  const {
    data: { session },
  } = await supabase.auth.getSession();

  signInAuthState(session);
  setAuthLoading(false);
};

// ✅ 세션 변경(로그인/로그아웃/갱신) 감지
export const subscribeToAuthChanges = () => {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    useAuthStore.getState().signInAuthState(session);
  });

  return subscription;
};

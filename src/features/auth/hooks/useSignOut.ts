import { useMutation } from '@tanstack/react-query';
import { apiSignOut } from '../api/apiSignOut';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '@/store/useUIStore';

export function useSignOut() {
  const signOutAuthState = useAuthStore((state) => state.signOutAuthState);
  const { showToast } = useUIStore();

  return useMutation({
    mutationFn: async () => {
      apiSignOut();
    },
    onSuccess: () => {
      showToast('성공적으로 로그아웃되었습니다.', 'success');
      signOutAuthState();
    },
  });
}

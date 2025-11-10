import { useMutation } from '@tanstack/react-query';
import { apiSignOut } from '../api/apiSignOut';
import { useAuthStore } from '../store/authStore';

export function useSignOut() {
  const signOutAuthState = useAuthStore((state) => state.signOutAuthState);

  return useMutation({
    mutationFn: async () => {
      apiSignOut();
    },
    onSuccess: () => {
      alert('성공적으로 로그아웃되었습니다.');
      signOutAuthState();
    },
  });
}

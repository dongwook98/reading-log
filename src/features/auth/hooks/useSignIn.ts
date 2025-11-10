import { useMutation } from '@tanstack/react-query';
import { apiSignIn } from '../api/apiSignIn';
import { useAuthStore } from '../store/authStore';

export function useSignIn() {
  const signInAuthState = useAuthStore((state) => state.signInAuthState);

  return useMutation({
    mutationFn: async (
      { email, password }: { email: string; password: string },
      context
    ) => {
      console.log('🚀 ~ useLoginMutation ~ context:', context);
      const data = await apiSignIn(email, password);

      return data;
    },
    onSuccess: ({ session }) => {
      signInAuthState(session);
    },
  });
}

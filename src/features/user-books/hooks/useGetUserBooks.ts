import { useQuery } from '@tanstack/react-query';
import { getUserBooks } from '../api/getUserBooks';
import { useAuthStore } from '@/features/auth/store/authStore';
import type { UserBookStatus } from '../types';

export const useGetUserBooks = (status?: UserBookStatus | null) => {
  const userId = useAuthStore((state) => state.userId);

  return useQuery({
    queryKey: ['user-books', userId, status],
    queryFn: () => getUserBooks({ userId: userId!, status }),
    enabled: !!userId,
  });
};

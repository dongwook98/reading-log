import { useQuery } from '@tanstack/react-query';
import { getUserBooksWithNoteCount } from '../api/getUserBooksWithNoteCount';
import { useAuthStore } from '@/features/auth/store/authStore';

export const useGetUserBooksWithNoteCount = () => {
  const userId = useAuthStore((state) => state.userId);

  return useQuery({
    queryKey: ['user-books-with-note-count', userId],
    queryFn: () => getUserBooksWithNoteCount(userId!),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5분간 캐싱
    gcTime: 1000 * 60 * 30, // 30분 후 캐시 정리
    retry: 1, // 실패 시 한 번만 재시도
  });
};

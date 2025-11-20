import { useQuery } from '@tanstack/react-query';
import type { UserBook } from '@/features/user-books/types';
import { getUserBookById } from '../api/getUserBookById';

export const useGetUserBookById = (userBookId: string) => {
  return useQuery<UserBook | null>({
    queryKey: ['userBook', userBookId],
    queryFn: () => getUserBookById(userBookId),
    enabled: !!userBookId, // userBookId가 있을 때만 실행
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteUserBook } from '../api/deleteUserBook';
import type { UserBook } from '../types';
import { useUIStore } from '@/store/useUIStore';

export function useDeleteUserBook() {
  const queryClient = useQueryClient();
  const { showToast } = useUIStore();

  return useMutation({
    mutationFn: deleteUserBook,
    onSuccess: (data, bookId: string) => {
      showToast(`${data.title}를 삭제 했습니다.`, 'success');

      queryClient.invalidateQueries({
        queryKey: ['user-books', data.user_id],
      });
      // 캐시에서 삭제된 책 제거
      queryClient.setQueryData<UserBook[]>(
        ['user-books'],
        (oldBooks) => oldBooks?.filter((book) => book.id !== bookId) ?? []
      );
    },
  });
}

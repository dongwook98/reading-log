import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteUserBook } from '../api/deleteUserBook';
import type { UserBook } from '../types';

export function useDeleteUserBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUserBook,
    onSuccess: (_, bookId: string) => {
      // 캐시에서 삭제된 책 제거
      queryClient.setQueryData<UserBook[]>(
        ['user_books'],
        (oldBooks) => oldBooks?.filter((book) => book.id !== bookId) ?? []
      );
    },
  });
}

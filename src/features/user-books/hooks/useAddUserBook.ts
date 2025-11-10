import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addUserBook } from '../api/addUserBook';
import type { UserBook } from '../types';
import { useUIStore } from '@/store/useUIStore';

export const useAddUserBook = () => {
  const queryClient = useQueryClient();
  const { showToast } = useUIStore();

  return useMutation({
    mutationFn: addUserBook,
    onSuccess: (newBook) => {
      queryClient.setQueryData<UserBook[]>(
        ['user_books', newBook.user_id],
        (old = []) => [...old, newBook]
      );
      showToast('해당 도서가 서재에 추가되었습니다.');
    },
    onError: () => {
      showToast('잠시 후 다시 시도해주세요.', 'error');
    },
  });
};

import { useUserBookReadingStartModal } from './../store/useUserBookReadingStartModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateUserBook } from '../api/updateUserBook';
import { useUIStore } from '@/store/useUIStore';

export function useUpdateUserBook() {
  const queryClient = useQueryClient();
  const { showToast } = useUIStore();
  const { isOpen, close } = useUserBookReadingStartModal();

  return useMutation({
    mutationFn: updateUserBook,
    onSuccess: (updatedBook) => {
      queryClient.invalidateQueries({
        queryKey: ['user-books'],
      });
      queryClient.setQueryData(['user-book', updatedBook.id], updatedBook);

      showToast(`${updatedBook.title}을 수정 했습니다.`, 'success');
      if (isOpen) {
        close();
      }
    },
  });
}

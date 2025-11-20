import { useMutation } from '@tanstack/react-query';
import { addUserBook } from '../api/addUserBook';

import { useUIStore } from '@/store/useUIStore';

export const useAddUserBook = () => {
  const { showToast } = useUIStore();

  return useMutation({
    mutationFn: addUserBook,
    onSuccess: (data) => {
      console.log('🚀 ~ useAddUserBook ~ data:', data);
      showToast(
        `${data.title} 도서를
        서재에 추가했습니다.`,
        'success'
      );
    },
    onError: (error) => {
      if (error instanceof Error) {
        showToast(error.message, 'error');
      }
    },
  });
};

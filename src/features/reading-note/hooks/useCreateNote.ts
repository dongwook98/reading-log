import { useMutation } from '@tanstack/react-query';
import { createNote } from '../api/createNote';
import { useUIStore } from '@/store/useUIStore';

export const useCreateNote = () => {
  const { showToast } = useUIStore();

  return useMutation({
    mutationFn: createNote,
    onSuccess: (data) => {
      console.log('🚀 ~ useCreateNote ~ data:', data);
      showToast('독서 노트 작성을 완료했습니다.', 'success');
    },
  });
};

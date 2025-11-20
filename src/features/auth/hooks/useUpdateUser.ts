import { useMutation } from '@tanstack/react-query';
import { updateUser } from '../api/updateUser';

export function useUpdateUser() {
  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      alert('계정 정보가 업데이트되었습니다.');
    },
    onError: (error) => {
      alert(error.message);
    },
  });
}

import { useMutation } from '@tanstack/react-query';
import { updateUserBookStatus } from '../api/updateUserBookStatus';

export function useUpdateUserBookStatus() {
  return useMutation({
    mutationFn: updateUserBookStatus,
  });
}

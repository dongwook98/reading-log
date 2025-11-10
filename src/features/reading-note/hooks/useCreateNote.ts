import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNote } from '../api/createNote';

export const useCreateNote = (isbn13: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNote,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['reading-notes', isbn13] }),
  });
};

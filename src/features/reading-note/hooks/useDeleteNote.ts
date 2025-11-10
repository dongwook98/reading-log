import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteNote } from '../api/deleteNote';

export const useDeleteNote = (isbn13: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteNote(isbn13),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['reading-notes', isbn13] }),
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateNote } from '../api/updateNote';

export const useUpdateNote = (isbn13: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      fields,
    }: {
      id: string;
      fields: { title: string; content: string };
    }) => updateNote(id, fields),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['reading-notes', isbn13] }),
  });
};

import { useQuery } from '@tanstack/react-query';
import { getNotes } from '../api/getNotes';

export const useGetNotes = (isbn13: string) => {
  return useQuery({
    queryKey: ['reading-notes', isbn13],
    queryFn: () => getNotes(isbn13),
  });
};

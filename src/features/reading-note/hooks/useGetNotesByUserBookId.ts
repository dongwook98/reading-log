import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import { getNotesByUserBookId } from '../api/getNotesByUserBookId';

export const useGetNotesByUserBookId = () => {
  const { userBookId } = useParams();

  return useQuery({
    queryKey: ['reading-notes', userBookId],
    queryFn: () => getNotesByUserBookId(userBookId!),
    enabled: !!userBookId, // 책이 선택된 경우에만 요청
  });
};

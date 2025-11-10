import { useSuspenseInfiniteQuery } from '@tanstack/react-query';
import { apiGetBookList } from '../api/apiGetBookList';

export const useBookList = (category: string, start = 1, maxResults = 10) => {
  return useSuspenseInfiniteQuery({
    queryKey: ['bookList', category, start, maxResults],
    queryFn: ({ pageParam = 1 }) =>
      apiGetBookList(category, pageParam, maxResults),
    staleTime: 10 * 60 * 1000, // 10분 캐싱,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      console.log('🚀 ~ useBookList ~ lastPage:', lastPage);

      return lastPage.nextStart || undefined;
    },
  });
};

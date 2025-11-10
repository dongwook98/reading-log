import { useSuspenseInfiniteQuery } from '@tanstack/react-query';
import { apiSearchBooks } from '../api/apiSearchBooks';

export default function useSearchBooks(query: string) {
  return useSuspenseInfiniteQuery({
    queryKey: ['search-books', query],
    queryFn: ({ pageParam = 1 }) =>
      apiSearchBooks({
        query: query,
        start: pageParam,
      }),
    staleTime: 0,
    refetchOnMount: 'always',
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextStart,
    select: (data) => {
      const allItems = data.pages.flatMap((page) => page.items);
      const meta = data.pages[0]?.meta;
      return { ...data, items: allItems, meta };
    },
  });
}

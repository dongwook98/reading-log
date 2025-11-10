import { useEffect, useRef } from 'react';
import { useBookList } from '../hooks/useBookList';
import type { CategoryKey } from '../types/BookCategory';
import BookGrid from './BookGird';
import Spinner from '@/components/Spinner';

type Props = {
  category: CategoryKey;
};

export default function BookListContainer({ category }: Props) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useBookList(category);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const books = data?.pages.flatMap((page) => page.data.item) || [];

  return (
    <>
      <BookGrid books={books} />
      <div ref={loadMoreRef} className='h-10' />
      {isFetchingNextPage && <Spinner size='xl' className='mx-auto' />}
    </>
  );
}
